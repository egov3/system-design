import { fireEvent, render, screen } from "@testing-library/react";

import { type IImageUploadSlotConfig, PersonalIDUpload } from "~components";
import { i18n } from "~constants/i18n";

import { mockCroppedImage } from "../../Mock/PhotoCutterMock";

jest.mock("../../../src/baseComponents/PhotoCutter", () =>
  jest.requireActual("../../Mock/PhotoCutterMock"),
);

const langDic = i18n.PersonalIDUpload;

const createSlot = (
  name: string,
  overrides: Partial<IImageUploadSlotConfig> = {},
): IImageUploadSlotConfig => ({
  buttonLabel: `Загрузить ${name}`,
  image: "",
  ratio: 3.5 / 4.5,
  requirements: {
    modalTitle: `Требования: ${name}`,
    title: `Список требований: ${name}`,
    items: ["Первое требование", "Второе требование"],
    imageSrc: `/img/${name}-requirements.webp`,
  },
  onFileSelect: jest.fn(() => true),
  onChange: jest.fn(),
  ...overrides,
});

const renderUpload = (
  photo = createSlot("photo"),
  signature = createSlot("signature"),
) =>
  render(
    <PersonalIDUpload
      lang="ru"
      photo={photo}
      signature={signature}
      accept=".jpg,.png"
      fileRequirements="JPG, PNG до 5 МБ"
      reviewRequirements="Ознакомьтесь с @action<фото> и @action<подписью>"
    />,
  );

const createFile = (name: string) =>
  new File(["content"], name, { type: "image/jpeg" });

describe("PersonalIDUpload", () => {
  beforeEach(() => {
    globalThis.URL.createObjectURL = jest.fn(
      (file) => `blob:${(file as File).name}`,
    );
    globalThis.URL.revokeObjectURL = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("(1) Should open the file picker after the requirements are confirmed from the upload button", () => {
    renderUpload();
    const [photoInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");
    const [photoButton] = screen.getAllByTestId("ImageUploadSlot_BUTTON");
    const photoInputClick = jest.spyOn(photoInput, "click");

    fireEvent.click(photoButton);
    const nextButton = screen.getByTestId("RequirementsModal_NEXT_BUTTON");

    expect(nextButton).toHaveTextContent(langDic.confirmAndContinue.ru);
    fireEvent.click(nextButton);
    expect(photoInputClick).toHaveBeenCalledTimes(1);
    expect(
      screen.queryByTestId("RequirementsModal_WRAPPER"),
    ).not.toBeInTheDocument();
  });

  it("(2) Should open the requirements from the caption link without the file picker", () => {
    renderUpload();
    const [, signatureInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");
    const signatureInputClick = jest.spyOn(signatureInput, "click");
    const [, signatureAction] = screen.getAllByTestId("TextWithAction_ACTION");

    fireEvent.click(signatureAction);
    const nextButton = screen.getByTestId("RequirementsModal_NEXT_BUTTON");

    expect(screen.getByTestId("ImageOverlay_IMAGE")).toHaveAttribute(
      "alt",
      "Требования: signature",
    );
    expect(nextButton).toHaveTextContent(langDic.confirm.ru);
    fireEvent.click(nextButton);
    expect(signatureInputClick).not.toHaveBeenCalled();
  });

  it("(3) Should show the errors under the card and mark both images invalid", () => {
    renderUpload(
      createSlot("photo", { error: "Ошибка фото" }),
      createSlot("signature", { error: "Ошибка подписи" }),
    );

    expect(
      screen.getByTestId("PersonalIDUpload_PHOTO_ERROR"),
    ).toHaveTextContent("Ошибка фото");
    expect(screen.getByTestId("PersonalIDUpload_SIGN_ERROR")).toHaveTextContent(
      "Ошибка подписи",
    );
    expect(
      screen.getByTestId("PersonalIDTemplate_PHOTO_INVALID"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("PersonalIDTemplate_SIGN_INVALID"),
    ).toBeInTheDocument();
  });

  it("(4) Should download the requirements image as png", () => {
    const image = document.createElement("img");
    jest.spyOn(window, "Image").mockReturnValue(image);
    const drawImage = jest.fn();
    jest
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
    jest
      .spyOn(HTMLCanvasElement.prototype, "toDataURL")
      .mockReturnValue("data:image/png;base64,photo");
    const anchorClick = jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation();
    renderUpload();
    const [photoAction] = screen.getAllByTestId("TextWithAction_ACTION");

    fireEvent.click(photoAction);
    fireEvent.click(screen.getByTestId("ImageOverlay_BUTTON"));
    fireEvent.load(image);

    expect(image).toHaveAttribute("src", "/img/photo-requirements.webp");
    expect(drawImage).toHaveBeenCalledWith(image, 0, 0);
    expect(anchorClick.mock.contexts[0]).toHaveProperty(
      "download",
      "photo-requirements.png",
    );
  });

  it("(5) Should not open the cropper when the app rejects the file", () => {
    renderUpload(createSlot("photo", { onFileSelect: jest.fn(() => false) }));
    const [photoInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");

    fireEvent.change(photoInput, {
      target: { files: [createFile("photo.pdf")] },
    });

    expect(globalThis.URL.createObjectURL).not.toHaveBeenCalled();
    expect(
      screen.queryByTestId("PhotoCutterMock_WRAPPER"),
    ).not.toBeInTheDocument();
  });

  it("(6) Should keep the image when the file selection is emptied", () => {
    const signature = createSlot("signature");
    renderUpload(createSlot("photo"), signature);
    const [, signatureInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");

    fireEvent.change(signatureInput, { target: { files: [] } });

    expect(signature.onChange).not.toHaveBeenCalled();
  });

  it("(7) Should pass the cropped image to onChange and revoke the file url", () => {
    const photo = createSlot("photo");
    renderUpload(photo);
    const [photoInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");

    fireEvent.change(photoInput, {
      target: { files: [createFile("photo.jpg")] },
    });

    expect(photo.onFileSelect).toHaveBeenCalledWith(expect.any(File));
    expect(screen.getByTestId("PhotoCutterMock_WRAPPER")).toHaveAttribute(
      "data-src",
      "blob:photo.jpg",
    );
    fireEvent.click(screen.getByTestId("PhotoCutterModal_NEXT_BUTTON"));
    expect(photo.onChange).toHaveBeenCalledWith(mockCroppedImage);
    expect(globalThis.URL.revokeObjectURL).toHaveBeenCalledWith(
      "blob:photo.jpg",
    );
  });

  it("(8) Should not change the image when the cropper is closed without confirming", () => {
    const photo = createSlot("photo");
    renderUpload(photo);
    const [photoInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");

    fireEvent.change(photoInput, {
      target: { files: [createFile("photo.jpg")] },
    });
    fireEvent.click(screen.getByTestId("ModalHeaderBtn_CLOSE"));

    expect(photo.onChange).not.toHaveBeenCalled();
    expect(
      screen.queryByTestId("PhotoCutterMock_WRAPPER"),
    ).not.toBeInTheDocument();
    expect(globalThis.URL.revokeObjectURL).toHaveBeenCalledWith(
      "blob:photo.jpg",
    );
  });

  it("(9) Should revoke an open file url on unmount", () => {
    const { unmount } = renderUpload();
    const [photoInput] = screen.getAllByTestId("ImageUploadSlot_INPUT");

    fireEvent.change(photoInput, {
      target: { files: [createFile("photo.jpg")] },
    });
    unmount();

    expect(globalThis.URL.revokeObjectURL).toHaveBeenCalledWith(
      "blob:photo.jpg",
    );
  });

  it("(10) Should not draw the requirements list without items", () => {
    renderUpload(
      createSlot("photo", {
        requirements: { ...createSlot("photo").requirements, items: [] },
      }),
    );
    const [photoAction] = screen.getAllByTestId("TextWithAction_ACTION");

    fireEvent.click(photoAction);

    expect(screen.getByTestId("RequirementsModal_CAPTION")).toBeInTheDocument();
    expect(
      screen.queryByTestId("RequirementsModal_CONTENT"),
    ).not.toBeInTheDocument();
  });

  it("(11) Should not download the image when the canvas is unavailable", () => {
    const image = document.createElement("img");
    jest.spyOn(window, "Image").mockReturnValue(image);
    jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const anchorClick = jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation();
    renderUpload();
    const [photoAction] = screen.getAllByTestId("TextWithAction_ACTION");

    fireEvent.click(photoAction);
    fireEvent.click(screen.getByTestId("ImageOverlay_BUTTON"));
    fireEvent.load(image);

    expect(anchorClick).not.toHaveBeenCalled();
  });
});
