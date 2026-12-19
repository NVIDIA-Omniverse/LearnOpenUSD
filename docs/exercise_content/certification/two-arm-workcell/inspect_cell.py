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

"""Print the composed values used in the roadmap's practice scene."""
from pathlib import Path

from pxr import Sdf, Usd, UsdGeom, UsdShade

stage = Usd.Stage.Open(str(Path(__file__).with_name("cell.usda")))
print("Linear scale (meters per unit):", UsdGeom.GetStageMetersPerUnit(stage))
for name in ("ArmA", "ArmB"):
    arm = stage.GetPrimAtPath("/Cell/" + name)
    finish = arm.GetAttribute("inspection:finish")
    angle = arm.GetChild("Tool").GetAttribute("xformOp:rotateZ")
    print(name, "finish:", finish.Get(), "| angle at 12:", angle.Get(12))

plate_path = "/Cell/ArmA/Tool/Plate"
plate = UsdGeom.Mesh.Get(stage, plate_path)
if plate:
    material, _ = UsdShade.MaterialBindingAPI(plate).ComputeBoundMaterial()
    points = plate.GetPointsAttr().Get()
    valid, reason = UsdGeom.Mesh.ValidateTopology(
        plate.GetFaceVertexIndicesAttr().Get(),
        plate.GetFaceVertexCountsAttr().Get(),
        len(points),
    )
    print("Plate topology:", "valid" if valid else reason)
    print("Plate points:", len(points))
    print("Plate extent:", plate.GetExtentAttr().Get())
    print("Bound material:", material.GetPath() if material else "unbound")

unloaded = Usd.Stage.Open(str(Path(__file__).with_name("cell.usda")), Usd.Stage.LoadNone)
print("ArmA exists before loading:", bool(unloaded.GetPrimAtPath("/Cell/ArmA")))
print("Plate exists before loading:", bool(unloaded.GetPrimAtPath(plate_path)))

# Replace the one reference on B for this session. The session layer has no
# filesystem anchor, so resolve the asset against the original cell layer.
root = stage.GetRootLayer()
arm_path = Sdf.ComputeAssetPathRelativeToLayer(root, "./arm.usda")
arm_b = stage.GetPrimAtPath("/Cell/ArmB")
session = stage.GetSessionLayer()
with Usd.EditContext(stage, session):
    replacement = Sdf.Reference(arm_path, layerOffset=Sdf.LayerOffset(offset=6))
    arm_b.GetReferences().SetReferences([replacement])

angle_b = stage.GetAttributeAtPath("/Cell/ArmB/Tool.xformOp:rotateZ")
print("ArmB angle at 12 with a six-frame delay:", angle_b.Get(12))
print("Session changed:", session.dirty, "| Cell layer changed:", root.dirty)
# Leaving EditContext restores the edit target. The session opinion still
# composes until we remove it. This fresh session contains only our edit.
session.Clear()
print("ArmB angle at 12 after clearing the session:", angle_b.Get(12))
