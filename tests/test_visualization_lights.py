# SPDX-FileCopyrightText: Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
# SPDX-License-Identifier: Apache-2.0

import json
import struct
from pathlib import Path
from unittest.mock import patch

import pytest
from pxr import Gf, Usd, UsdGeom, UsdLux

from lousd.utils.visualization import DisplayUSD, FlattenFile


def _read_glb_json(glb_path: Path) -> dict:
    data = glb_path.read_bytes()
    magic, version, _length = struct.unpack_from("<4sII", data, 0)
    assert magic == b"glTF"
    assert version == 2
    chunk_length, chunk_type = struct.unpack_from("<I4s", data, 12)
    assert chunk_type == b"JSON"
    return json.loads(data[20 : 20 + chunk_length].decode("utf-8"))


def _create_lit_cube_stage(usd_path: Path) -> Path:
    stage = Usd.Stage.CreateNew(str(usd_path))
    geom_scope = UsdGeom.Scope.Define(stage, "/Geometry")
    UsdGeom.Cube.Define(stage, geom_scope.GetPath().AppendPath("Box"))

    lights_scope = UsdGeom.Scope.Define(stage, "/Lights")
    distant_light = UsdLux.DistantLight.Define(
        stage, lights_scope.GetPath().AppendPath("Sun")
    )
    distant_light.GetColorAttr().Set(Gf.Vec3f(1.0, 0.0, 0.0))
    distant_light.GetIntensityAttr().Set(120.0)
    UsdGeom.XformCommonAPI(distant_light).SetRotate((45.0, 0.0, 0.0))

    sphere_light = UsdLux.SphereLight.Define(
        stage, lights_scope.GetPath().AppendPath("SphereLight")
    )
    sphere_light.GetColorAttr().Set(Gf.Vec3f(0.0, 0.0, 1.0))
    sphere_light.GetIntensityAttr().Set(50000.0)
    UsdGeom.XformCommonAPI(sphere_light).SetTranslate((5.0, 10.0, 0.0))

    stage.Save()
    return usd_path


@pytest.mark.parametrize("as_list", [False, True])
def test_display_usd_exports_lights_and_sets_exposure(tmp_path: Path, as_list: bool):
    usd_path = _create_lit_cube_stage(tmp_path / "lit_cube.usda")
    target = [str(usd_path)] if as_list else str(usd_path)

    captured_html: list[str] = []
    with patch(
        "lousd.utils.visualization.display",
        side_effect=lambda obj: captured_html.append(obj.data),
    ):
        DisplayUSD(target, show_usd_lights=True)

    assert len(captured_html) == 1
    assert 'exposure="0.02"' in captured_html[0]

    glb = _read_glb_json(usd_path.with_suffix(".glb"))
    assert "KHR_lights_punctual" in glb.get("extensionsUsed", [])
    lights = glb.get("extensions", {}).get("KHR_lights_punctual", {}).get("lights", [])
    by_type = {light["type"]: light for light in lights}
    assert set(by_type) == {"directional", "point"}
    assert by_type["directional"]["intensity"] == pytest.approx(120.0)
    assert by_type["directional"]["color"] == pytest.approx([1.0, 0.0, 0.0])
    assert by_type["point"]["intensity"] == pytest.approx(50000.0)
    assert by_type["point"]["color"] == pytest.approx([0.0, 0.0, 1.0])


@pytest.mark.parametrize("as_list", [False, True])
def test_display_usd_omits_lights_and_exposure_by_default(tmp_path: Path, as_list: bool):
    usd_path = _create_lit_cube_stage(tmp_path / "unlit_cube.usda")
    target = [str(usd_path)] if as_list else str(usd_path)

    captured_html: list[str] = []
    with patch(
        "lousd.utils.visualization.display",
        side_effect=lambda obj: captured_html.append(obj.data),
    ):
        DisplayUSD(target)

    assert len(captured_html) == 1
    assert "exposure=" not in captured_html[0]

    glb = _read_glb_json(usd_path.with_suffix(".glb"))
    assert "KHR_lights_punctual" not in glb.get("extensionsUsed", [])


def test_flatten_cube_normals_point_outward(tmp_path: Path):
    usd_path = tmp_path / "cube.usda"
    stage = Usd.Stage.CreateNew(str(usd_path))
    UsdGeom.Cube.Define(stage, "/Box")
    stage.Save()

    flattened_path = FlattenFile(str(usd_path))
    flat_stage = Usd.Stage.Open(flattened_path)
    mesh = UsdGeom.Mesh(flat_stage.GetPrimAtPath("/Box"))

    points = mesh.GetPointsAttr().Get()
    counts = mesh.GetFaceVertexCountsAttr().Get()
    indices = mesh.GetFaceVertexIndicesAttr().Get()
    normals = mesh.GetNormalsAttr().Get()

    offset = 0
    for face_idx, count in enumerate(counts):
        face_indices = indices[offset : offset + count]
        center = Gf.Vec3f(0.0, 0.0, 0.0)
        for vi in face_indices:
            center += points[vi]
        expected_normal = (center / count).GetNormalized()

        for fv in range(offset, offset + count):
            assert Gf.Vec3f(normals[fv]) == pytest.approx(
                expected_normal
            ), f"face {face_idx} vertex {fv}: got {normals[fv]}, expected {expected_normal}"
        offset += count
