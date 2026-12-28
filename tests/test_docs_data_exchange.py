# SPDX-FileCopyrightText: Copyright (c) 2025 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
# SPDX-License-Identifier: Apache-2.0
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

"""Tests for the Data Exchange obj2usd.py exercise scripts."""

from pathlib import Path
import re
import shutil
import subprocess
import sys

from pxr import Usd, UsdGeom, UsdShade
import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
DATA_EXCHANGE_ASSETS = REPO_ROOT / "docs" / "exercise_content" / "data_exchange"

MATERIAL_LESSONS = [
    pytest.param(
        "docs/data-exchange/data-extraction/exercise-extracting-materials.md",
        True,
        False,
        id="extracting-materials",
    ),
    pytest.param(
        "docs/data-exchange/asset-validation/exercise-asset-validation-testing.md",
        True,
        False,
        id="asset-validation",
    ),
    pytest.param(
        "docs/data-exchange/data-transformation/transformation-hierarchy.md",
        True,
        True,
        id="transformation-hierarchy",
    ),
    pytest.param(
        "docs/data-exchange/data-transformation/exercise-export-option.md",
        True,
        True,
        id="export-option",
    ),
]

LESSONS = [
    pytest.param(
        "docs/data-exchange/data-extraction/exercise-extracting-geometry.md",
        False,
        False,
        id="extracting-geometry",
    ),
    *MATERIAL_LESSONS,
]

EXPECTED_FACES = {"Cube": 6, "Sphere": 512, "Cone": 33}
EXPECTED_MATERIALS = {
    "Cube": ("Material_001", (0.001456, 0.0, 0.800149), 0.08),
    "Sphere": ("Material_003", (0.800007, 0.003168, 0.004181), 0.0),
    "Cone": ("Material_002", (0.800133, 0.725402, 0.001204), 1.0),
}
EXPECTED_POINTS = {"Cube": 8, "Sphere": 482, "Cone": 33}


def _extract_obj2usd_script(lesson_path: Path) -> str:
    """Return the last Python code block containing ArgumentParser."""
    content = lesson_path.read_text(encoding="utf-8")
    blocks = re.findall(r"```py\r?\n(.*?)```", content, flags=re.DOTALL)
    matches = [block for block in blocks if "ArgumentParser" in block]
    assert matches, f"No obj2usd script block found in {lesson_path}"
    return matches[-1]


def _run_lesson_script(
    tmp_path: Path,
    lesson_relpath: str,
    obj_path: Path,
    extra_args: list[str] | None = None,
    *,
    expected_warning: str | None = None,
) -> Path:
    script_path = tmp_path / "obj2usd.py"
    script_path.write_text(
        _extract_obj2usd_script(REPO_ROOT / lesson_relpath), encoding="utf-8"
    )
    output_path = tmp_path / f"{obj_path.stem}.usda"
    cmd = [sys.executable, str(script_path), str(obj_path), "-o", str(output_path)]
    if extra_args:
        cmd.extend(extra_args)
    result = subprocess.run(cmd, capture_output=True, text=True, check=False)
    assert result.returncode == 0, (
        f"{lesson_relpath} failed (exit {result.returncode}):\n"
        f"{result.stderr or result.stdout}"
    )
    if expected_warning:
        assert expected_warning in result.stderr
    return output_path


@pytest.mark.parametrize("lesson_relpath,has_materials,has_world", LESSONS)
def test_obj2usd_lesson_scripts(
    tmp_path: Path, lesson_relpath: str, has_materials: bool, has_world: bool
) -> None:
    """Each Data Exchange lesson script converts shapes.obj to a valid USD stage."""
    obj_path = tmp_path / "shapes.obj"
    shutil.copy2(DATA_EXCHANGE_ASSETS / "shapes.obj", obj_path)
    shutil.copy2(DATA_EXCHANGE_ASSETS / "shapes.mtl", tmp_path / "shapes.mtl")

    output_path = _run_lesson_script(tmp_path, lesson_relpath, obj_path)
    stage = Usd.Stage.Open(str(output_path))
    assert stage is not None

    prefix = "/World" if has_world else ""
    for mesh_name, expected_faces in EXPECTED_FACES.items():
        prim = stage.GetPrimAtPath(f"{prefix}/{mesh_name}")
        assert prim.IsValid(), f"Missing mesh prim {prefix}/{mesh_name}"
        mesh = UsdGeom.Mesh(prim)

        counts = mesh.GetFaceVertexCountsAttr().Get()
        indices = mesh.GetFaceVertexIndicesAttr().Get()
        points = mesh.GetPointsAttr().Get()
        normals = mesh.GetNormalsAttr().Get()

        assert len(counts) == expected_faces
        assert len(points) == EXPECTED_POINTS[mesh_name]
        valid, reason = UsdGeom.Mesh.ValidateTopology(indices, counts, len(points))
        assert valid, f"Invalid topology on {mesh_name}: {reason}"
        assert normals is not None and len(normals) == len(indices)
        assert mesh.GetNormalsInterpolation() == UsdGeom.Tokens.faceVarying

        if has_materials:
            binding = UsdShade.MaterialBindingAPI(prim).ComputeBoundMaterial()[0]
            assert binding.GetPrim().IsValid(), (
                f"Missing material binding on {mesh_name}"
            )
            name, color, roughness = EXPECTED_MATERIALS[mesh_name]
            assert binding.GetPrim().GetName() == name
            shader = binding.ComputeSurfaceSource()[0]
            assert tuple(shader.GetInput("diffuseColor").Get()) == pytest.approx(color)
            assert shader.GetInput("roughness").Get() == pytest.approx(roughness)


@pytest.mark.parametrize("lesson_relpath,has_materials,has_world", MATERIAL_LESSONS)
def test_obj2usd_multiple_materials(
    tmp_path: Path, lesson_relpath: str, has_materials: bool, has_world: bool
) -> None:
    """Warn and use the first face's material for the entire mesh."""
    obj_path = tmp_path / "split.obj"
    shutil.copy2(DATA_EXCHANGE_ASSETS / "shapes.mtl", tmp_path / "shapes.mtl")
    obj_path.write_text(
        "mtllib shapes.mtl\no Quad\n"
        "v 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\n"
        "usemtl Material.003\nf 1 2 3\nusemtl Material.001\nf 1 3 4\n",
        encoding="utf-8",
    )
    output = _run_lesson_script(
        tmp_path,
        lesson_relpath,
        obj_path,
        expected_warning="Quad uses multiple materials",
    )
    stage = Usd.Stage.Open(str(output))
    prim = stage.GetPrimAtPath("/World/Quad" if has_world else "/Quad")
    binding = UsdShade.MaterialBindingAPI(prim).ComputeBoundMaterial()[0]
    assert binding.GetPrim().GetName() == "Material_003"


def test_obj2usd_mesh_without_normals_or_material(tmp_path: Path) -> None:
    """A minimal OBJ without normals or materials converts without error."""
    obj_path = tmp_path / "bare_quad.obj"
    obj_path.write_text(
        "o Quad\nv 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\nf 1 2 3 4\n",
        encoding="utf-8",
    )
    output_path = _run_lesson_script(
        tmp_path,
        "docs/data-exchange/data-transformation/exercise-export-option.md",
        obj_path,
    )
    stage = Usd.Stage.Open(str(output_path))
    prim = stage.GetPrimAtPath("/World/Quad")
    assert prim.IsValid()
    mesh = UsdGeom.Mesh(prim)
    assert list(mesh.GetFaceVertexCountsAttr().Get()) == [4]
    assert len(mesh.GetPointsAttr().Get()) == 4
    assert mesh.GetNormalsAttr().Get() is None
    assert not UsdShade.MaterialBindingAPI(prim).ComputeBoundMaterial()[0]
