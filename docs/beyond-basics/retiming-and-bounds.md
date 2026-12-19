---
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

jupytext:
  text_representation:
    extension: .md
    format_name: myst
    format_version: 0.13
    jupytext_version: 1.17.2
kernelspec:
  display_name: Python 3 (ipykernel)
  language: python
  name: python3
---
# Exercise: Retime and Inspect an Animated Asset

Your assembly slows a conveyor down. You'll check when a sensor fires, edit one inspection field and repair the conveyor's bounds after an animation change. Run the three examples independently with OpenUSD 25.11.

## Distinguish sample times from stored values

A sensor has two values at {term}`time sample <Time Sample>` 8. Its next trigger is a {term}`time code <Time Code>` of 12 and its speed reading is a double of 12. What happens to each when a reference applies a {term}`layer offset <Layer Offset>`?

Both stages use the same time codes per second. In this case, the mapping is `stage time = source time * scale + offset`. Read [Configuring TimeCode Scaling and Offsets](https://openusd.org/release/user_guides/time_and_animated_values.html#configuring-timecode-scaling-and-offsets-using-layeroffsets) and predict the three numbers.

```{code-cell}
:test-tags: [retime-values]

from pxr import Sdf, Usd

source = Usd.Stage.CreateInMemory()
sensor = source.DefinePrim("/Sensor")
trigger = sensor.CreateAttribute("nextTrigger", Sdf.ValueTypeNames.TimeCode)
speed = sensor.CreateAttribute("speed", Sdf.ValueTypeNames.Double)
trigger.Set(Sdf.TimeCode(12), 8)
speed.Set(12.0, 8)

assembly = Usd.Stage.CreateInMemory()
mounted = assembly.DefinePrim("/Line/Sensor")
offset = Sdf.LayerOffset(offset=4, scale=2)
mounted.GetReferences().AddReference(source.GetRootLayer().identifier, "/Sensor", offset)
event = mounted.GetAttribute("nextTrigger")
reading = mounted.GetAttribute("speed")
print("Samples:", event.GetTimeSamples())
print("Next trigger:", event.Get(20).GetValue(), "Speed:", reading.Get(20))
assert event.GetTimeSamples() == reading.GetTimeSamples() == [20.0]
assert event.Get(20) == Sdf.TimeCode(28)
assert reading.Get(20) == 12.0
```

Both samples move to `8 * 2 + 4 = 20`. The stored `timecode` also maps to `12 * 2 + 4 = 28`. USD has no reason to transform the ordinary double. If the speed needs physical adjustment, your application must supply it.

## Change one nested field

A technician takes over the inspection. Preserve the calibration ID and the asset serial number. Use [UsdObject.SetCustomDataByKey](https://openusd.org/release/api/class_usd_object.html) to author a sparse dictionary in a stronger layer. A colon separates successive dictionary keys.

```{code-cell}
:test-tags: [nested-inspection]

from pxr import Usd

inspection = Usd.Stage.CreateInMemory()
sensor = inspection.DefinePrim("/Sensor")
sensor.SetCustomData({"qa": {"owner": "Sam", "calibration": 17}, "serial": "C8"})
with Usd.EditContext(inspection, inspection.GetSessionLayer()):
    sensor.SetCustomDataByKey("qa:owner", "Kim")

print("Composed inspection:", sensor.GetCustomDataByKey("qa"))
assert sensor.GetCustomDataByKey("qa:owner") == "Kim"
assert sensor.GetCustomDataByKey("qa:calibration") == 17
assert sensor.GetCustomDataByKey("serial") == "C8"
assert inspection.GetRootLayer().GetPrimAtPath("/Sensor").customData["qa"]["owner"] == "Sam"
```

Inspect `inspection.GetSessionLayer().ExportToString()`. Why can the original author still change the calibration ID? The {term}`session layer <Session Layer>` contributes only the owner key.

## Repair stale local bounds

The conveyor belt doubles in length at time 2. The points have changed, but the authored `extent` still describes the old length. Predict what a bounds query will return before making the repair. See [UsdGeomBoundable.ComputeExtent](https://openusd.org/release/api/class_usd_geom_boundable.html).

```{code-cell}
:test-tags: [repair-extent]

from pxr import Usd, UsdGeom

stage = Usd.Stage.CreateInMemory()
belt = UsdGeom.Mesh.Define(stage, "/Belt")
belt.CreateFaceVertexCountsAttr([4])
belt.CreateFaceVertexIndicesAttr([0, 1, 2, 3])
points = belt.CreatePointsAttr()
extent = belt.CreateExtentAttr()
for time, length in [(1, 2), (2, 4)]:
    points.Set([(0, 0, 0), (length, 0, 0), (length, 1, 0), (0, 1, 0)], time)
    extent.Set([(0, 0, 0), (2, 1, 0)], time)

boundable = UsdGeom.Boundable(belt.GetPrim())
before = boundable.ComputeExtent(Usd.TimeCode(2))
expected = UsdGeom.PointBased.ComputeExtent(points.Get(2))
print("Authored:", before, "From points:", expected)
assert before[1][0] == 2 and expected[1][0] == 4
extent.Set(expected, 2)
after = boundable.ComputeExtent(Usd.TimeCode(2))
assert after == expected
assert boundable.ComputeExtent(Usd.TimeCode(1))[1][0] == 2
print("Repaired at time 2:", after)
```

An authored extent can answer a bounds query without reading points. Recompute affected samples in the mesh's local space. A world transform belongs outside these values. If your tool reuses a `UsdGeom.BBoxCache`, clear or rebuild it after editing.

## Key Takeaways

- A layer offset moves sample times and stored `timecode` values. Ordinary numbers retain their values.
- Set one key to leave unrelated {term}`metadata <Metadata>` available from weaker layers.
- Compare authored extents with the geometry at the same time, then check another sample after the repair.
