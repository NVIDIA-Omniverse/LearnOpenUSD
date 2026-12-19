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
# Exercise: Deliver an Editable Asset

A supplier renamed a folder and the recipient still needs to change finishes. You'll repair a {term}`reference <Reference>` and a texture path, then compare three ways of delivering a {term}`stage <Stage>`. Both examples use temporary directories and OpenUSD 25.11.

## Rewrite paths on a copy

Sketch the recipient's directory tree first. Move `old/asset.usda` and `old/paint.png` into `new/`. Keep `logo.png` beside the root layer. Which paths must change?

[UsdUtils.ModifyAssetPaths](https://openusd.org/25.11/api/dependencies_8h.html) calls a function on asset paths authored in **one layer** and edits that layer in place. Return the original string for every path outside the move. The function doesn't copy files or recursively edit referenced layers.

```{code-cell}
:test-tags: [delivery-paths]

from pathlib import Path
from shutil import copy2, copytree
from tempfile import TemporaryDirectory

from pxr import Sdf, Usd, UsdUtils


def repath(path):
    if path.startswith("old/"):
        return "./new/" + path[len("old/"):]
    return path


with TemporaryDirectory() as folder:
    source = Path(folder) / "supplier"
    output = Path(folder) / "delivery"
    (source / "old").mkdir(parents=True)
    (source / "old/asset.usda").write_text(
        '#usda 1.0\ndef "Chair" {\n    def "Seat" {}\n}\n'
    )
    # Empty files are sufficient for a path check. No image is decoded.
    (source / "old/paint.png").touch()
    (source / "logo.png").touch()
    root = source / "model.usda"
    root.write_text('''#usda 1.0
def "Chair" (prepend references = @old/asset.usda@</Chair>)
{
    custom asset texture = @old/paint.png@
    custom asset logo = @./logo.png@
}
''')
    original = root.read_bytes()
    copytree(source / "old", output / "new")
    copy2(source / "logo.png", output / "logo.png")

    working = Sdf.Layer.OpenAsAnonymous(str(root))
    UsdUtils.ModifyAssetPaths(working, repath)
    references = list(working.GetCompositionAssetDependencies())
    texture = working.GetAttributeAtPath("/Chair.texture").default.path
    logo = working.GetAttributeAtPath("/Chair.logo").default.path
    print("Authored paths:", references, texture, logo)
    assert references == ["./new/asset.usda"]
    assert (texture, logo) == ("./new/paint.png", "./logo.png")

    destination = output / root.name
    working.Export(str(destination))
    delivered = Usd.Stage.Open(str(destination))
    assert delivered.GetPrimAtPath("/Chair/Seat")
    chair = delivered.GetPrimAtPath("/Chair")
    for name, expected in [("texture", "new/paint.png"), ("logo", "logo.png")]:
        asset = chair.GetAttribute(name).Get()
        assert asset.resolvedPath and Path(asset.resolvedPath).samefile(output / expected)
    assert root.read_bytes() == original
    print("Seat composed, both files found in delivery, source unchanged.")
```

The root defines `Chair` even if the reference breaks. Checking `Seat` proves the reference contributed content. Inspecting `.path` checks the authored string, while `.resolvedPath` tells you which file USD found. Try skipping the texture move and identify the first check that fails.

## Keep both finishes editable

Predict which outputs will let a recipient change the {term}`variant set <Variant Set>`. Test selection by reading a value that differs between variants. Merely finding the selected color in the file tells you very little.

- `stage.Flatten()` writes the composed result for the current selections and load state. External textures can still be dependencies.
- [UsdUtils.FlattenLayerStack](https://openusd.org/25.11/api/flatten_layer_stack_8h.html) combines the local {term}`layer stack <Layer Stack>` and retains composition arcs such as variants and references. Dependencies may still need to travel separately.
- [UsdUtils.LocalizeAsset](https://openusd.org/25.11/api/localize_asset_8h.html) gathers dependencies into a directory and adjusts paths. Use it when the recipient needs the layers and their relationships.

```{code-cell}
:test-tags: [delivery-variants]

from pathlib import Path
from tempfile import TemporaryDirectory

from pxr import Sdf, Usd, UsdUtils


def inspect_product(path):
    stage = Usd.Stage.Open(str(path))
    model = stage.GetPrimAtPath("/Chair")
    finish = model.GetVariantSet("finish")
    assert model.GetAttribute("color").Get() == "blue"
    colors = {}
    # Try each finish without saving selections into the product.
    with Usd.EditContext(stage, stage.GetSessionLayer()):
        for name in finish.GetVariantNames():
            finish.SetVariantSelection(name)
            colors[name] = model.GetAttribute("color").Get()
    return colors


with TemporaryDirectory() as folder:
    base = Path(folder)
    source = base / "supplier"
    source.mkdir()
    looks = Usd.Stage.CreateNew(str(source / "looks.usda"))
    model = looks.DefinePrim("/Chair")
    finish = model.GetVariantSets().AddVariantSet("finish")
    for name in ("red", "blue"):
        finish.AddVariant(name)
        finish.SetVariantSelection(name)
        with finish.GetVariantEditContext():
            model.CreateAttribute("color", Sdf.ValueTypeNames.Token).Set(name)
    looks.GetRootLayer().Save()

    root = source / "model.usda"
    assembly = Usd.Stage.CreateNew(str(root))
    assembly.GetRootLayer().subLayerPaths = ["./looks.usda"]
    assembly.GetRootLayer().Save()
    assembly.Flatten().Export(str(base / "stage.usda"))
    UsdUtils.FlattenLayerStack(assembly).Export(str(base / "stack.usda"))
    assert UsdUtils.LocalizeAsset(str(root), str(base / "bundle"))
    # Make the supplier files unavailable before checking the deliveries.
    del assembly, model, finish, looks
    source.rename(base / "offline")

    products = {
        "stage": inspect_product(base / "stage.usda"),
        "stack": inspect_product(base / "stack.usda"),
        "bundle": inspect_product(base / "bundle/model.usda"),
    }
    for product, colors in products.items():
        print(product, colors or "fixed blue")
    assert products["stage"] == {}
    assert products["stack"] == products["bundle"] == {"blue": "blue", "red": "red"}
```

Which output would you send if the recipient must edit the original looks sublayer? Open the bundle and find `looks.usda`. A flattened layer stack keeps the choices in this example but loses that layer boundary.

## Key Takeaways

- Check the authored paths, the resolved files and a prim contributed by the reference.
- Choose a delivery method by testing what the recipient must still be able to change.
