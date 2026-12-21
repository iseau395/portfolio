import { make_video, make_image } from "#lib/project_page/media_file.js"

// VIDEO

export const first_spin_up = await make_video("combat-robot/first_spin_up", 1080, 1920)
export const match_video = await make_video("combat-robot/match_video", 1280, 720)

// IMAGES
export const fully_assembled = await make_image("combat-robot/fully_assembled.webp", 1600, 1200);
export const solidworks_assem = await make_image("combat-robot/solidworks_assem.webp", 1592, 1090);
export const solidworks_transparent = await make_image("combat-robot/solidworks_transparent.webp", 1600, 1202);
export const solidworks_weapon_section = await make_image("combat-robot/solidworks_weapon_section.webp", 1161, 762);