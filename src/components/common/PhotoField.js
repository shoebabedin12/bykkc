import React from "react";
import { HiOutlineCamera } from "react-icons/hi";
import resizePhoto from "../../helpers/resizePhoto";

// Photo picker for a formik form with an "image" field.
const PhotoField = ({ formik }) => {
  const { image } = formik.values;
  const error = formik.touched.image && formik.errors.image;

  const handlePhoto = async (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    try {
      await formik.setFieldValue("image", await resizePhoto(file));
    } catch (err) {
      input.value = "";
      await formik.setFieldTouched("image", true, false);
      formik.setFieldError("image", "This photo could not be opened. Please choose a JPG or PNG photo.");
    }
  };

  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold">Profile photo</p>
      <label className="flex cursor-pointer items-center gap-4 rounded-md border border-dashed border-[#8b8c93] p-3 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand hover:border-ink">
        {image ? (
          <img src={image} alt="Your selected profile" className="h-14 w-14 rounded-full object-cover" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mat">
            <HiOutlineCamera className="h-6 w-6" aria-hidden="true" />
          </span>
        )}
        <span>
          <span className="block font-semibold">{image ? "Change photo" : "Choose a photo"}</span>
          <span className="block text-sm text-ink-soft">JPG or PNG</span>
        </span>
        <input
          type="file"
          name="image"
          accept="image/*"
          className="sr-only"
          onChange={handlePhoto}
          aria-describedby={error ? "image-error" : undefined}
        />
      </label>
      {error && (
        <p id="image-error" className="mt-1.5 text-sm font-medium text-brand">
          {error}
        </p>
      )}
    </div>
  );
};

export default PhotoField;
