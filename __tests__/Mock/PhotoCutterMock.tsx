import { useEffect } from "react";

import type { IPhotoCutterProps } from "~baseComponents";

export const mockCroppedImage = "data:image/png;base64,cropped";

export const PhotoCutter = ({
  src,
  ratio,
  onCropChange,
}: IPhotoCutterProps) => {
  useEffect(() => {
    onCropChange?.(mockCroppedImage);
  }, [onCropChange]);

  return (
    <div
      data-testid="PhotoCutterMock_WRAPPER"
      data-src={src}
      data-ratio={ratio}
    />
  );
};
