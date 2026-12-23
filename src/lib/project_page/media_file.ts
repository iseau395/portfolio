export interface VideoFile {
    path: string,
    width: number,
    height: number,
}

export interface ImageFile {
    path: string,
    width: number,
    height: number,
}

export function make_video(path: string, width: number, height: number): VideoFile {
    return {
        path,
        width,
        height
    }
}

export function make_image(path: string, width: number, height: number): ImageFile {
    return {
        path,
        width,
        height
    }
}