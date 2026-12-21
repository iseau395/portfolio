import type { Picture } from "@sveltejs/enhanced-img";

const BASE_PATH = "../assets"

export type VideoFile = {
    mp4?: string,
    webm: string,
    width: number,
    height: number,
} | {
    mp4: string,
    webm?: string,
    width: number,
    height: number,
}

export interface ImageFile {
    file: string,
    enhanced?: Picture,
    width: number,
    height: number,
}

export async function make_video(path: string, width: number, height: number): Promise<VideoFile> {
    return {
        mp4: (await import(/* @vite-ignore */`${BASE_PATH}/${path}.mp4`)).default,
        webm: (await import(/* @vite-ignore */`${BASE_PATH}/${path}.webm`)).default,
        width,
        height
    }
}

export async function make_image(path: string, width: number, height: number, no_enhanced = false): Promise<ImageFile> {
    return {
        file: (await import(/* @vite-ignore */`${BASE_PATH}/${path}.webp`)).default,
        enhanced: no_enhanced ? undefined : (await import(/* @vite-ignore */`${BASE_PATH}/${path}.webp?enhanced`)).default,
        width,
        height
    }
}