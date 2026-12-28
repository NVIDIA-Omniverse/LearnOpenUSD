# Exercise: Transforming the Prim Hierarchy

In this exercise, we will create our first transformation step to turn our converted output into a {term}`asset <Asset>` that is easy to {term}`reference <Reference>` and to fix the `defaultPrim` validation error. Let's look at the tree view of a USD {term}`layer <Layer>` produced by `obj2usd`.

![](../../images/data-exchange/image10.png)

Notice that there are multiple {term}`prims <Prim>` under the {term}`stage <Stage>` pseudo-root (or root). While our converter output faithfully represents the flat hierarchy from OBJ, it creates two usability issues in OpenUSD:

- There is no `defaultPrim` {term}`metadata <Metadata>` to reference this stage without specifying a target prim.
- Even with `defaultPrim` set, there's no easy way to reference the entire asset since all the prims that make up the asset don't share a common ancestor prim.

This is why we should add a transformation step to make converted OBJs easier to use out-of-box in OpenUSD. Let's choose to make this a transformation that always runs as part of our converter because it's critical to provide good UX for end users.

1. First, **open** `obj2usd.py`

2. Let’s add a new function to handle this transformation. **Copy** and **paste** this code between `extract()` and `transform()`:

```py
def set_default_prim(stage: Usd.Stage):
    """Set a default prim to make this stage referenceable

    OBJ has no notion of a scene graph hierarchy or a scene root.
    This is a mandatory chaser to move all prims under a default prim
    to make this asset referenceable.
    Args:
        stage (Usd.Stage): The stage to modify
    """

    # Get the prim in the root namespace that we want to reparent under the default prim.
    root_prims = stage.GetPseudoRoot().GetChildren()
    world_prim = UsdGeom.Xform.Define(stage, "/World").GetPrim()
    stage.SetDefaultPrim(world_prim)
    editor = Usd.NamespaceEditor(stage)
    for prim in root_prims:
        editor.ReparentPrim(prim, world_prim)
        editor.ApplyEdits()
```

This function creates a new `UsdGeom.Xform` prim called "/World" and sets it as the `defaultPrim`. It then parents all of the other prims in the root {term}`namespace <Namespace>` to "/World" using `Usd.NamespaceEditor` so that they all share a common ancestor and can be reference together.

This won’t do anything until we call the new function in `transform()`.

3. **Copy** and **paste** this code into `transform()`:

```py
set_default_prim(stage)
```

``````{dropdown} Click to reveal our Python code up to this point.
:animate: fade-in
:icon: code-square

```py
import argparse
import logging
import math
from enum import Enum
from pathlib import Path

import tinyobjloader
from pxr import Gf, Sdf, Tf, Usd, UsdGeom, UsdShade

logger = logging.getLogger("obj2usd")


class UpAxis(Enum):
    Y = UsdGeom.Tokens.y
    Z = UsdGeom.Tokens.z

    def __str__(self):
        return self.value

# ADD CODE BELOW HERE
# vvvvvvvvvvvvvvvvvvv

def extract(input_file: Path, output_file: Path) -> Usd.Stage:
    logger.info("Executing extraction phase...")
    # Load the obj using tinyobjloader
    scene = tinyobjloader.load(str(input_file), triangulate=False)
    # Define the stage where the output will go 
    stage: Usd.Stage = Usd.Stage.CreateNew(str(output_file))
    UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.y)
    # Assume linear units as meters.
    UsdGeom.SetStageMetersPerUnit(stage, UsdGeom.LinearUnits.meters)

    vertices = scene.attrib.vertices.tolist()
    normals = scene.attrib.normals.tolist()

    for shape in scene.shapes:
        mesh = shape.mesh
        # Replace any invalid characters with underscores.
        sanitized_mesh_name = Tf.MakeValidIdentifier(shape.name)
        usd_mesh = UsdGeom.Mesh.Define(stage, f"/{sanitized_mesh_name}")
        # OBJ indexes one global vertex list. Keep only the points used by
        # this mesh and renumber its indices to match.
        global_indices = [int(i) for i in mesh.vertex_indices]
        used_indices = sorted(set(global_indices))
        local_index = {index: i for i, index in enumerate(used_indices)}

        usd_mesh.CreatePointsAttr([tuple(vertices[i]) for i in used_indices])
        usd_mesh.CreateFaceVertexCountsAttr().Set([int(count) for count in mesh.num_face_vertices])
        usd_mesh.CreateFaceVertexIndicesAttr().Set([local_index[i] for i in global_indices])
        # Treat the mesh as a polygonal mesh and not a subdivision surface.
        # Respect the normals or lack of normals from OBJ.
        usd_mesh.CreateSubdivisionSchemeAttr(UsdGeom.Tokens.none)
        normal_indices = [int(i) for i in mesh.normal_indices]
        # An index of -1 means that the face vertex has no normal.
        if normal_indices and -1 not in normal_indices:
            usd_mesh.CreateNormalsAttr([tuple(normals[i]) for i in normal_indices])
            # OBJ stores one normal per face vertex.
            usd_mesh.SetNormalsInterpolation(UsdGeom.Tokens.faceVarying)
        
        # Get the mesh's material by index
        # scene.materials is a list of tinyobjloader materials
        if len(set(mesh.material_ids)) > 1:
            logger.warning("%s uses multiple materials. Only the first face's assignment applies to the mesh.", shape.name)
        material_id = int(mesh.material_ids[0]) if len(mesh.material_ids) else -1
        if material_id < 0:
            continue
        mtl = scene.materials[material_id]
        sanitized_mat_name = Tf.MakeValidIdentifier(mtl.name)
        material_path = Sdf.Path(f"/{sanitized_mat_name}")
        # Create the material prim
        material: UsdShade.Material = UsdShade.Material.Define(stage, material_path)
        # Create a UsdPreviewSurface Shader prim.
        shader: UsdShade.Shader = UsdShade.Shader.Define(stage, material_path.AppendChild("Shader"))
        shader.CreateIdAttr("UsdPreviewSurface")
        # Connect shader surface output as an output for the material graph.
        material.CreateSurfaceOutput().ConnectToSource(shader.ConnectableAPI(), UsdShade.Tokens.surface)
        # Get colors
        diffuse_color = mtl.diffuse
        emissive_color = mtl.emission
        specular_color = mtl.specular
        # Convert specular shininess to roughness.
        roughness = 1 - math.sqrt(mtl.shininess / 1000.0)

        shader.CreateInput("useSpecularWorkflow", Sdf.ValueTypeNames.Int).Set(1)
        shader.CreateInput("diffuseColor", Sdf.ValueTypeNames.Color3f).Set(Gf.Vec3f(diffuse_color))
        shader.CreateInput("emissiveColor", Sdf.ValueTypeNames.Color3f).Set(Gf.Vec3f(emissive_color))
        shader.CreateInput("specularColor", Sdf.ValueTypeNames.Color3f).Set(Gf.Vec3f(specular_color))
        shader.CreateInput("roughness", Sdf.ValueTypeNames.Float).Set(roughness)
        binding_api = UsdShade.MaterialBindingAPI.Apply(usd_mesh.GetPrim())
        binding_api.Bind(material)

    return stage


def set_default_prim(stage: Usd.Stage):
    """Set a default prim to make this stage referenceable

    OBJ has no notion of a scene graph hierarchy or a scene root.
    This is a mandatory chaser to move all prims under a default prim
    to make this asset referenceable.
    Args:
        stage (Usd.Stage): The stage to modify
    """

    # Get the prim in the root namespace that we want to reparent under the default prim.
    root_prims = stage.GetPseudoRoot().GetChildren()
    world_prim = UsdGeom.Xform.Define(stage, "/World").GetPrim()
    stage.SetDefaultPrim(world_prim)
    editor = Usd.NamespaceEditor(stage)
    for prim in root_prims:
        editor.ReparentPrim(prim, world_prim)
        editor.ApplyEdits()


def transform(stage: Usd.Stage, args: argparse.Namespace):
    logger.info("Executing transformation phase...")
    set_default_prim(stage)


def main(args: argparse.Namespace):
    # Extract the .obj
    stage: Usd.Stage = extract(args.input, args.output)
    # Transformations to be applied to the scene hierarchy
    transform(stage, args)
    # Save the Stage after editing
    stage.Save()

# ^^^^^^^^^^^^^^^^^^^^
# ADD CODE ABOVE HERE


if __name__ == "__main__":
    logging.basicConfig(level=logging.DEBUG)
    parser = argparse.ArgumentParser(
        "obj2usd", description="An OBJ to USD converter script."
    )
    parser.add_argument("input", help="Input OBJ file", type=Path)
    parser.add_argument("-o", "--output", help="Specify an output USD file", type=Path)
    export_opts = parser.add_argument_group("Export Options")
    export_opts.add_argument(
        "-u",
        "--up-axis",
        help="Specify the up axis for the exported USD stage.",
        type=UpAxis,
        choices=list(UpAxis),
        default=UpAxis.Y,
    )

    args = parser.parse_args()
    if args.output is None:
        args.output = args.input.parent / f"{args.input.stem}.usda"

    logger.info(f"Converting {args.input}...")
    main(args)
    logger.info(f"Converted results output as: {args.output}.")
    logger.info(f"Done.")
```

``````

4. **Save** the file and **execute** the script by running the following in the terminal:

Windows:
```powershell
python .\data_exchange\obj2usd.py .\data_exchange\shapes.obj
```
Linux:
```sh
python ./data_exchange/obj2usd.py ./data_exchange/shapes.obj
```

5. **Open** the output USD stage with usdview to see the result:

Windows:
```powershell
.\scripts\usdview.bat .\data_exchange\shapes.usda
```
Linux:
```sh
./scripts/usdview.sh ./data_exchange/shapes.usda
```

You should now see in the usdview tree view that only "World" is parented under root (pseudo-root) and all of the mesh and material prims are parented under "World".

![](../../images/data-exchange/image23.png)

6. **Run** usdchecker to validate that `defaultPrim` metadata is now set:

Windows:
```powershell
.\scripts\usdchecker.bat .\data_exchange\shapes.usda
```
Linux:
```sh
env PYTHONHOME="$PWD/python" ./scripts/usdchecker.sh ./data_exchange/shapes.usda
```

Congratulations! No more errors reported. You've now created a fully compliant OpenUSD asset.