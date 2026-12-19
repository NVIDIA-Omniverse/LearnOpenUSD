# SPDX-FileCopyrightText: Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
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

"""Regression checks for the executed lessons and the published practice ZIP."""

from pathlib import Path
import runpy
from shutil import copy2, copytree
from zipfile import ZipFile

from pxr import Gf, Sdf, Usd, UsdGeom, UsdUtils
import pytest


def test_delivery(run_notebook):
    nb = run_notebook("data-exchange/asset-validation/portable-delivery.ipynb")
    assert nb.repath("old/item.usda") == "./new/item.usda"
    assert nb.repath("other/old/item.usda") == "other/old/item.usda"
    assert nb.repath("./logo.png") == "./logo.png"
    assert nb.products["stage"] == {}
    for product in ("stack", "bundle"):
        assert nb.products[product] == {"blue": "blue", "red": "red"}


def test_conversion(run_notebook):
    nb = run_notebook("data-exchange/data-transformation/geometry-conversion.ipynb")
    assert nb.convert_point((100, 200, 300)) == Gf.Vec3d(1, 3, -2)
    assert nb.normal.GetLength() == pytest.approx(1)
    assert abs(Gf.Dot(nb.normal, nb.tangent)) < 1e-6
    assert len(nb.vertices) == 5
    # Reconstruct the original face corners from the single exported index.
    for corner, index in enumerate(nb.triangles):
        assert nb.vertices[index] == (nb.points[nb.indices[corner]], nb.uvs[corner])


def test_retiming_metadata_and_bounds(run_notebook):
    nb = run_notebook("beyond-basics/retiming-and-bounds.ipynb")
    assert nb.event.GetTimeSamples() == [20]
    assert nb.event.Get(20) == Sdf.TimeCode(28)
    assert nb.reading.Get(20) == 12
    assert nb.sensor.GetCustomDataByKey("qa") == {"owner": "Kim", "calibration": 17}
    assert nb.before != nb.after
    for time in (1, 2):
        assert nb.extent.Get(time) == UsdGeom.PointBased.ComputeExtent(nb.points.Get(time))


def test_population_and_provenance(run_notebook):
    nb = run_notebook("creating-composition-arcs/inspect-population.ipynb")
    assert nb.author == nb.campus.GetRootLayer()
    assert nb.reference.GetIntroducingPrimPath() == "/Campus/A"
    assert nb.presence(nb.masked) == [True, True, False, False]
    assert nb.presence(nb.deferred) == [True, True, True, False]
    assert "/Campus/A/Machine" not in nb.visited
    assert nb.campus.GetPrimAtPath("/Campus/A/Machine")


def test_resolver_search(run_notebook):
    nb = run_notebook("beyond-basics/asset-resolution.ipynb")
    assert nb.found == {"./textures/t.png": False, "textures/t.png": True}


def test_material_control(run_notebook):
    nb = run_notebook(
        "scene-description-blueprints/materials-shaders.ipynb",
        tags=["materials-interface"],
    )
    assert nb.producer.Get() == 0.75
    nb.shot_paint.GetInput("roughness").GetAttr().Clear()
    assert nb.producer.Get() == 0.25


@pytest.fixture
def practice(tmp_path):
    build = Path(__file__).resolve().parents[1] / "docs/_build/html/_static"
    with ZipFile(build / "certification-exercise-files.zip") as archive:
        archive.extractall(tmp_path)
    return tmp_path / "certification"


@pytest.mark.parametrize("bad_index", [False, True])
def test_workcell_session_and_topology(practice, bad_index, capsys):
    cell = practice / "two-arm-workcell"
    if bad_index:
        mesh = cell / "geometry.usda"
        mesh.write_text(mesh.read_text().replace("[0, 1, 2, 3]", "[0, 1, 2, 4]"))
    original = {path: path.read_bytes() for path in cell.glob("*.usda")}
    result = runpy.run_path(str(cell / "inspect_cell.py"))
    assert result["valid"] is not bad_index
    assert bool(result["reason"]) == bad_index
    output = capsys.readouterr().out
    assert "six-frame delay: 22.5" in output
    assert "Cell layer changed: False" in output
    assert result["angle_b"].Get(12) == 0
    assert all(path.read_bytes() == data for path, data in original.items())


def test_rail_signal_exercise(practice, monkeypatch):
    monkeypatch.chdir(practice)
    make_yard = runpy.run_path(str(practice / "rail-signal/make_yard.py"))["make_yard"]
    root = make_yard()
    original = {p: p.read_bytes() for p in root.parent.rglob("*") if p.is_file()}
    stage = Usd.Stage.Open(str(root), Usd.Stage.LoadNone)
    assert not stage.GetPrimAtPath("/Yard/East/Sign")
    stage.Load("/Yard/East")
    assert not stage.GetPrimAtPath("/Yard/West/Sign")
    for name, time, flash in (("East", 5, 9), ("West", 13, 21)):
        signal = stage.GetPrimAtPath("/Yard/" + name)
        event = signal.GetAttribute("nextFlash")
        assert event.GetTimeSamples() == [time]
        assert event.Get(time) == Sdf.TimeCode(flash)
        assert signal.GetAttribute("voltage").Get(time) == 24

    sign = UsdGeom.Mesh.Get(stage, "/Yard/East/Sign")
    points = sign.GetPointsAttr().Get()
    assert UsdGeom.Mesh.ValidateTopology(
        sign.GetFaceVertexIndicesAttr().Get(), sign.GetFaceVertexCountsAttr().Get(), len(points)
    )[0]
    assert sign.GetExtentAttr().Get()[1][2] == 1000
    assert UsdGeom.PointBased.ComputeExtent(points)[1][2] * UsdGeom.GetStageMetersPerUnit(stage) == 1.5

    delivery = practice / "delivery"
    copytree(root.parent / "parts", delivery / "equipment")
    copy2(root.parent / "notes.txt", delivery)
    layer = Sdf.Layer.OpenAsAnonymous(str(root))
    UsdUtils.ModifyAssetPaths(layer, lambda path: path.replace("./parts/", "./equipment/"))
    layer.Export(str(delivery / root.name))
    delivered = Usd.Stage.Open(str(delivery / root.name))
    for name in ("East", "West"):
        assert delivered.GetPrimAtPath(f"/Yard/{name}/Sign")
    assert Path(delivered.GetDefaultPrim().GetAttribute("calibration").Get().resolvedPath).samefile(
        delivery / "equipment/calibration.txt"
    )
    assert delivered.GetDefaultPrim().GetAttribute("notes").Get().path == "./notes.txt"
    west = delivered.GetPrimAtPath("/Yard/West")
    with Usd.EditContext(delivered, delivered.GetSessionLayer()):
        west.GetVariantSet("lens").SetVariantSelection("green")
    assert west.GetAttribute("lensColor").Get() == "green"
    assert delivered.GetAttributeAtPath("/Yard/East.lensColor").Get() == "amber"
    delivered.GetSessionLayer().Clear()
    assert west.GetAttribute("lensColor").Get() == "amber"
    assert all(path.read_bytes() == data for path, data in original.items())
