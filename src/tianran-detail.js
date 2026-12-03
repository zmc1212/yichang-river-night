// A classic script can supply the photographs to WebGL when index.html is opened locally.
import brick from '../assets/materials/tianran-brick.webp';
import portal from '../assets/materials/tianran-portal.webp';

document.currentScript.dispatchEvent(new CustomEvent('photographs', {detail: [brick, portal]}));
