"""Prepare the river-wall albedo, tangent-space normals and roughness."""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "scripts" / "material-source" / "river-revetment-v5.png"
DESTINATION = ROOT / "assets" / "materials"
SIZE = 768


def periodic(image):
    # Remove the low-frequency mismatch across each seam while keeping the stone grain.
    jump = np.zeros_like(image)
    jump[0] = image[-1] - image[0]
    jump[-1] = -jump[0]
    jump[:,0] += image[:,-1] - image[:,0]
    jump[:,-1] += image[:,0] - image[:,-1]
    angles = np.arange(SIZE) * (2*np.pi/SIZE)
    frequencies = 2*np.cos(angles[:,None]) + 2*np.cos(angles[None,:]) - 4
    frequencies[0,0] = 1
    spectrum = np.fft.fft2(jump, axes=(0,1)) / frequencies[:,:,None]
    spectrum[0,0] = 0
    return np.clip(image-np.fft.ifft2(spectrum,axes=(0,1)).real,0,1)


def image(data):
    return Image.fromarray(np.uint8(np.rint(np.clip(data,0,1)*255)))


def main(source):
    with Image.open(source) as original:
        photo = original.convert("RGB").resize((SIZE,SIZE),Image.Resampling.LANCZOS)
    albedo = periodic(np.asarray(photo,dtype=np.float32)/255)
    base = image(albedo)
    base.save(DESTINATION/"revetment-c.webp",quality=92,method=6)
    gray = base.convert("L")
    smoothed = np.asarray(gray.filter(ImageFilter.GaussianBlur(.77)),dtype=np.float32)/255
    granular = np.asarray(gray,dtype=np.float32)/255
    relief = .70*smoothed + .30*granular
    dx = (np.roll(relief,-1,axis=1)-np.roll(relief,1,axis=1)) * 3.2
    dy = (np.roll(relief,-1,axis=0)-np.roll(relief,1,axis=0)) * 3.2
    normals = np.stack((-dx,dy,np.ones_like(dx)),axis=-1)
    normals /= np.linalg.norm(normals,axis=-1,keepdims=True)
    image(normals*.5+.5).save(DESTINATION/"revetment-n.webp",quality=92,method=6)
    image(.70 + smoothed*.44 + (granular-smoothed)*.20).save(DESTINATION/"revetment-r.webp",quality=88,method=6)


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv)>1 else SOURCE)
