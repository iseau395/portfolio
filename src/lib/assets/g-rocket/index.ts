import { make_video, make_image } from "#lib/project_page/media_file.js"

// VIDEO
export const launch = await make_video("g-rocket/launch", 720, 1280);
export const recovery = await make_video("g-rocket/recovery", 1080, 1920);

// IMAGES
export const cad_transparent = await make_image("g-rocket/cad_transparent", 1784, 906);
export const assembled = await make_image("g-rocket/assembled", 900, 1200);
export const tail = await make_image("g-rocket/tail", 900, 1200);
export const tail_slicer = await make_image("g-rocket/tail_slicer", 1213, 848);