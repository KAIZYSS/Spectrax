// cameraService.js wraps the browser HTML5 media stream capabilities

let currentStream = null;

export const openCamera = async (videoElement, idealFacingMode = 'environment') => {
  try {
    const constraints = {
      video: { facingMode: idealFacingMode, width: { ideal: 1080 }, height: { ideal: 1920 } },
      audio: false
    };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    if (videoElement) {
      videoElement.srcObject = stream;
    }
    currentStream = stream;
    return stream;
  } catch (err) {
    console.error('Camera access failed:', err);
    throw err;
  }
};

export const stopCamera = () => {
  if (currentStream) {
    currentStream.getTracks().forEach(track => track.stop());
    currentStream = null;
  }
};

export const captureSnapshot = (videoElement) => {
  if (!videoElement) return null;
  const canvas = document.createElement('canvas');
  canvas.width = videoElement.videoWidth;
  canvas.height = videoElement.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg');
};
