import { make_video, make_image } from "#lib/project_page/media_file.js"

// VIDEO
export const launch = make_video("g-rocket/launch", 720, 1280);
export const recovery = make_video("g-rocket/recovery", 1080, 1920);

// IMAGES
export const cad_transparent = make_image("g-rocket/cad_transparent.webp", 1784, 906);
export const assembled = make_image("g-rocket/assembled.webp", 900, 1200);
export const tail = make_image("g-rocket/tail.webp", 900, 1200);
export const tail_slicer = make_image("g-rocket/tail_slicer.webp", 1213, 848);