import React from "react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { addToPastes, updateToPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Home = ({ viewPaste, setViewPaste }) => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);
  const msg = document.getElementById("msg");

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p.id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId]);

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (viewPaste) {
      setViewPaste(false);
    } else if (pasteId) {
      dispatch(updateToPaste(paste));
      msg.textContent = "Paste updated succesfully";
      setTimeout(() => {
        msg.textContent = "";
      }, 2000);
    } else {
      dispatch(addToPastes(paste));
      msg.textContent = "Paste added succesfully";
      setTimeout(() => {
        msg.textContent = "";
      }, 2000);
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div>
      <div class="flex flex-row gap-3">
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          class="bg-black p-2 px-4 rounded-2xl outline-0 w-[70%]"
          disabled={viewPaste ? true : false}
        />

        <button
          onClick={() => createPaste()}
          className="px-4 py-2 rounded-4xl text-white bg-blue-600"
        >
          {viewPaste ? "Back" : pasteId ? "Update paste" : "Create paste"}
        </button>
      </div>
      <textarea
        class="bg-black p-2 px-3 rounded-2xl mt-3 min-w-[500px] outline-0"
        onChange={(e) => {
          setValue(e.target.value);
        }}
        rows={20}
        value={value}
        placeholder="Enter Content"
        disabled={viewPaste ? true : false}
      ></textarea>
      <div id="msg"></div>
    </div>
  );
};

export default Home;
