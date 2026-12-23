export interface PageSearchData {
    title: string,
    path: string,
    keywords: string[],
}

export default [
    {
        title: "Baja Rear Gearbox",
        path: "baja/rear-gearbox",
        keywords: ["m26 car", "baja sae", "cad", "solidworks", "fea", "finite element analysis", "cam", "cnc", "machining", "milling", "lathe"]
    },
    {
        title: "Baja U-Joints and Halfshaft",
        path: "baja/u-joints",
        keywords: ["m26 car", "baja sae", "cad", "solidworks", "fea", "finite element analysis", "cam", "cnc", "machining", "milling", "lathe", "CV", "constant velocity"]
    },
    {
        title: "Baja One-Way Bearing Test",
        path: "baja/one-ways",
        keywords: ["m25 car", "baja sae", "cad", "solidworks", "fea", "finite element analysis", "cam", "cnc", "machining", "milling", "lathe", "sprag clutch"]
    },
    {
        title: "Baja Brake Rotor",
        path: "baja/brake-rotor",
        keywords: ["m25 car", "baja sae", "cad", "solidworks", "fea", "finite element analysis", "topology optimization"]
    },
    {
        title: "G-Motor Model Rocket",
        path: "misc/g-rocket",
        keywords: ["cad", "solidworks", "composites", "aerodynamics", "3d printing", "orca slicer", "epoxy", "solid motor"]
    },
    {
        title: "3lb Combat Robot",
        path: "misc/3lb-combat-robot",
        keywords: ["cad", "solidworks", "machining", "lathe", "battlebots", "asme", "3d printing", "tpu"]
    }
] as PageSearchData[]