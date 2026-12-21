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

export async function make_video(path: string, width: number, height: number): Promise<VideoFile> {
    return {
        path,
        width,
        height
    }
}

export async function make_image(path: string, width: number, height: number): Promise<ImageFile> {
    return {
        path,
        width,
        height
    }
}