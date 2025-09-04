import React from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Pastes = ({ viewPaste, setViewPaste }) => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    let msg = document.getElementById("msg");
    msg.textContent = "Paste deleted succesfully";
    setTimeout(() => {
      msg.textContent = "";
    }, 2000);
  }

  function handleCopy(pasteContent) {
    navigator.clipboard.writeText(pasteContent);
    let msg = document.getElementById("msg");
    msg.textContent = "Paste copied succesfully";
    setTimeout(() => {
      msg.textContent = "";
    }, 2000);
  }

  function handleShare(pasteId) {
    navigator.clipboard.writeText(`http://localhost:5173/?pasteId=${pasteId}`);
    let msg = document.getElementById("msg");
    msg.textContent = "Link copied succesfully";
    setTimeout(() => {
      msg.textContent = "";
    }, 2000);
  }

  return (
    <div>
      <input
        type="search"
        placeholder="Search paste"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
        }}
        class="bg-black p-2 px-4 rounded-2xl outline-0 w-[500px]"
      />
      <div className="list flex flex-col gap-3 mt-3 mb-2">
        {filteredData.length > 0
          ? filteredData.map((paste) => {
              return (
                <div className="flex flex-col items-center gap-3 rounded-2xl bg-black p-5 pt-3">
                  <div className="flex flex-row justify-between w-[100%] px-3">
                    <div>{paste.title}</div>
                    <div>{paste.createdAt.slice(0, 10)}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="btn">
                      <Link to={`/?pasteId=${paste?.id}`}>Edit</Link>
                    </button>
                    <button className="btn">
                      <Link
                        to={`/?pasteId=${paste?.id}`}
                        onClick={() => setViewPaste(true)}
                      >
                        View
                      </Link>
                    </button>
                    <button
                      className="btn"
                      onClick={() => handleDelete(paste?.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn"
                      onClick={() => handleCopy(paste?.content)}
                    >
                      Copy
                    </button>
                    <button
                      className="btn"
                      onClick={() => handleShare(paste?.id)}
                    >
                      Share
                    </button>
                  </div>
                </div>
              );
            })
          : ""}
      </div>
      <div id="msg"></div>
    </div>
  );
};

export default Pastes;
