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
# Exercise: Find a Missing Prim

A campus viewer lists building A but skips a machine inside it. Was the building excluded, was its {term}`payload <Payload>` deferred, or did the viewer skip a branch during {term}`stage traversal <Stage Traversal>`? You'll test each explanation and trace the building's {term}`reference <Reference>` to its authoring layer.

## Compare three ways to limit work

Both buildings reference the same asset. Only its payload supplies the machine. Predict which paths a direct lookup will find under each opening policy. Look up `OpenMasked` and `LoadNone` in the [UsdStage API](https://openusd.org/release/api/class_usd_stage.html).

```{code-cell}
:test-tags: [population-setup]

from pxr import Pcp, Usd

detail = Usd.Stage.CreateInMemory("detail.usda")
detail.DefinePrim("/Equipment/Machine")

building = Usd.Stage.CreateInMemory("building.usda")
asset = building.DefinePrim("/Building")
asset.GetPayloads().AddPayload(detail.GetRootLayer().identifier, "/Equipment")

campus = Usd.Stage.CreateInMemory("campus.usda")
for name in ("A", "B"):
    site = campus.DefinePrim("/Campus/" + name)
    site.GetReferences().AddReference(building.GetRootLayer().identifier, "/Building")

root = campus.GetRootLayer()
mask = Usd.StagePopulationMask()
mask.Add("/Campus/A")
masked = Usd.Stage.OpenMasked(root, mask)
deferred = Usd.Stage.Open(root, Usd.Stage.LoadNone)


def presence(stage):
    paths = ["/Campus/A", "/Campus/A/Machine", "/Campus/B", "/Campus/B/Machine"]
    return [bool(stage.GetPrimAtPath(path)) for path in paths]


print("A, A/Machine, B, B/Machine")
for label, stage in [("Full", campus), ("Masked", masked), ("Deferred", deferred)]:
    print(label, presence(stage))
assert presence(masked) == [True, True, False, False]
assert presence(deferred) == [True, False, True, False]
deferred.Load("/Campus/A")
assert presence(deferred) == [True, True, True, False]
```

The population mask includes A, its ancestors and its subtree here. B is outside the mask. The deferred stage initially has both building roots. Loading A brings in its machine while B's payload remains unloaded.

Now run this cell after the first one. Prune A during traversal and try to retrieve the skipped machine by path.

```{code-cell}
:test-tags: [population-prune]

visited = []
iterator = iter(campus.Traverse())
for prim in iterator:
    visited.append(str(prim.GetPath()))
    if prim.GetPath() == "/Campus/A":
        iterator.PruneChildren()

print("Visited:", visited)
assert "/Campus/A/Machine" not in visited
assert "/Campus/B/Machine" in visited
assert presence(campus) == [True, True, True, True]
```

`PruneChildren()` affects this iterator. Another consumer can still retrieve the machine. Counting visited prims alone cannot tell you which prims were populated.

## Trace a reference to its author

Use [UsdPrimCompositionQuery](https://openusd.org/release/api/class_usd_prim_composition_query.html) on A. Filter for reference arcs because the query also includes a root arc and can include payloads. Which file would you edit to replace only A's reference?

```{code-cell}
:test-tags: [population-query]

site = campus.GetPrimAtPath("/Campus/A")
arcs = Usd.PrimCompositionQuery(site).GetCompositionArcs()
references = [arc for arc in arcs if arc.GetArcType() == Pcp.ArcTypeReference]
assert len(references) == 1
reference = references[0]
author = reference.GetIntroducingLayer()
print("Authored in:", author.GetDisplayName(), "at", reference.GetIntroducingPrimPath())
print("Targets:", reference.GetTargetLayer().GetDisplayName())
assert author == root
assert reference.GetTargetLayer() == building.GetRootLayer()
```

[GetIntroducingLayer](https://openusd.org/release/api/class_usd_prim_composition_query_arc.html) locates the layer that authored the arc, here `campus.usda`. The target lives in `building.usda`. To investigate which specs contributed to a particular attribute instead, inspect that property's `GetPropertyStack()` at the time of interest.

## Key Takeaways

- Check direct lookup, the population mask and payload load state before interpreting a traversal.
- Query the arc type and its introducing layer before changing an assembly.
