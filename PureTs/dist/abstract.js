"use strict";
class TakePhoto {
    constructor(cameraMode, filterMode) {
        this.cameraMode = cameraMode;
        this.filterMode = filterMode;
    }
}
const Na = new TakePhoto("test", "Test");
console.log(Na);
