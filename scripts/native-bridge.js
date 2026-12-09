import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Capacitor } from "@capacitor/core";
import { Share } from "@capacitor/share";

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error || new Error("Could not read export file"));
    reader.onload = () => resolve(String(reader.result).split(",", 2)[1]);
    reader.readAsDataURL(blob);
  });
}

window.paperglassNative = {
  isNative: Capacitor.isNativePlatform(),

  async takePhoto() {
    const photo = await Camera.getPhoto({
      source: CameraSource.Camera,
      resultType: CameraResultType.Uri,
      quality: 95,
      correctOrientation: true,
      saveToGallery: false,
      allowEditing: false,
    });
    if (!photo.webPath) throw new Error("Camera did not return a photo");

    const response = await fetch(photo.webPath);
    if (!response.ok) throw new Error("Could not load captured photo");
    const blob = await response.blob();
    const extension = photo.format === "png" ? "png" : "jpg";
    return { blob, name: `photo-${Date.now()}.${extension}` };
  },

  async shareBlob(blob, filename) {
    const saved = await Filesystem.writeFile({
      path: filename,
      data: await blobToBase64(blob),
      directory: Directory.Cache,
      recursive: true,
    });

    await Share.share({
      title: filename,
      files: [saved.uri],
      dialogTitle: "Save or share your scan",
    });
  },
};
