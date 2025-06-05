import React, { useReducer, useState } from "react";
import "./Add.scss";
import { gigReducer, INITIAL_STATE } from "../../reducers/gigReducer";
import upload from "../../utils/upload";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Add = () => {
  const [singleFile, setSingleFile] = useState(undefined);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [state, dispatch] = useReducer(gigReducer, INITIAL_STATE);

  const handleChange = (e) => {
    dispatch({
      type: "CHANGE_INPUT",
      payload: { name: e.target.name, value: e.target.value },
    });
  };

  const handleFeature = (e) => {
    e.preventDefault();
    const value = e.target[0].value.trim();
    if (value) {
      dispatch({
        type: "ADD_FEATURE",
        payload: value,
      });
      e.target[0].value = "";
    }
  };

  const handleUpload = async () => {
    setUploading(true);
    try {
      const cover = singleFile ? await upload(singleFile) : "";
      const images = files.length
        ? await Promise.all([...files].map(async (file) => await upload(file)))
        : [];
      toast.success('Upload successful!');
      dispatch({ type: "ADD_IMAGES", payload: { cover, images } });
    } catch (err) {
      toast.error('Upload failed. Please try again.');
      console.log(err);
    }
    setUploading(false);
  };

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (gig) => newRequest.post("/gigs", gig),
    onSuccess: () => {
      queryClient.invalidateQueries(["myGigs"]);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploading) {
      toast.info("Please wait for the upload to finish.");
      return;
    }
    try {
      await mutation.mutateAsync(state);
      await new Promise((resolve) => {
        toast.success('Gig successfully created!', {
          onClose: () => resolve()
        });
      });
      navigate('/mygigs');
    } catch (error) {
      toast.error('Error creating gig. Please try again');
    }
  };

  return (
    <div className="add">
      <ToastContainer position="top-center"/>
      <div className="container">
        <h1>Add New Gig</h1>
        <div className="sections">
          <div className="info">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g. I will do something I'm really good at"
              onChange={handleChange}
              required
              aria-label="Gig title"
              disabled={mutation.isLoading}
            />
            <label htmlFor="cat">Category</label>
            <select name="cat" id="cat" onChange={handleChange} required disabled={mutation.isLoading}>
              <option value="">Select category</option>
              <option value="design">Design</option>
              <option value="web">Web Development</option>
              <option value="animation">Animation</option>
              <option value="music">Music</option>
            </select>
            <div className="images">
              <div className="imagesInputs">
                <label htmlFor="coverImage">Cover Image</label>
                <input
                  id="coverImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setSingleFile(e.target.files[0])}
                  aria-label="Cover image"
                  disabled={uploading || mutation.isLoading}
                />
                {singleFile && <span className="filename">{singleFile.name}</span>}
                <label htmlFor="uploadImages">Upload Images</label>
                <input
                  id="uploadImages"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setFiles(e.target.files)}
                  aria-label="Upload images"
                  disabled={uploading || mutation.isLoading}
                />
                {files && files.length > 0 && (
                  <span className="filename">
                    {Array.from(files).map((file) => file.name).join(", ")}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleUpload}
                disabled={uploading || mutation.isLoading || (!singleFile && (!files || files.length === 0))}
                aria-busy={uploading}
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </div>
            <label htmlFor="desc">Description</label>
            <textarea
              name="desc"
              id="desc"
              placeholder="Brief descriptions to introduce your service to customers"
              cols="0"
              rows="16"
              onChange={handleChange}
              required
              aria-label="Gig description"
              disabled={mutation.isLoading}
            ></textarea>
            <button
              onClick={handleSubmit}
              disabled={mutation.isLoading || uploading}
              aria-busy={mutation.isLoading}
            >
              {mutation.isLoading ? "Creating..." : "Create"}
            </button>
          </div>
          <div className="details">
            <label htmlFor="shortTitle">Service Title</label>
            <input
              id="shortTitle"
              type="text"
              name="shortTitle"
              placeholder="e.g. One-page web design"
              onChange={handleChange}
              required
              aria-label="Service title"
              disabled={mutation.isLoading}
            />
            <label htmlFor="shortDesc">Short Description</label>
            <textarea
              name="shortDesc"
              id="shortDesc"
              onChange={handleChange}
              placeholder="Short description of your service"
              cols="30"
              rows="10"
              required
              aria-label="Short description"
              disabled={mutation.isLoading}
            ></textarea>
            <label htmlFor="deliveryTime">Delivery Time (e.g. 3 days)</label>
            <input
              id="deliveryTime"
              type="number"
              name="deliveryTime"
              onChange={handleChange}
              required
              min={1}
              aria-label="Delivery time"
              disabled={mutation.isLoading}
            />
            <label htmlFor="revisionNumber">Revision Number</label>
            <input
              id="revisionNumber"
              type="number"
              name="revisionNumber"
              onChange={handleChange}
              required
              min={0}
              aria-label="Revision number"
              disabled={mutation.isLoading}
            />
            <label htmlFor="featureInput">Add Features</label>
            <form action="" className="add" onSubmit={handleFeature}>
              <input
                id="featureInput"
                type="text"
                placeholder="e.g. page design"
                aria-label="Feature"
                disabled={mutation.isLoading}
              />
              <button type="submit" disabled={mutation.isLoading}>Add</button>
            </form>
            <div className="addedFeatures">
              {state?.features?.map((f) => (
                <div className="item" key={f}>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({ type: "REMOVE_FEATURE", payload: f })
                    }
                    disabled={mutation.isLoading}
                  >
                    {f}
                    <span aria-label="Remove feature">×</span>
                  </button>
                </div>
              ))}
            </div>
            <label htmlFor="price">Price</label>
            <input
              id="price"
              type="number"
              onChange={handleChange}
              name="price"
              required
              min={1}
              aria-label="Price"
              disabled={mutation.isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Add;