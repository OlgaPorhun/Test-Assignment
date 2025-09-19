import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Add } from "@mui/icons-material";

import { Path } from "../../utils";
import CreateCashBook from "./CreateCashBook";
import { searchCashbookReducer } from "../../redux/reducer/cashbook";

const Topbar = ({ view, setView }) => {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState("paper");

  const { pathname } = useLocation();
  const title = pathname.split("/")[1] || "CashBook";
  const pathArr = pathname.split("/").filter((item) => item !== "");
  const showAddButton = !pathArr.includes("create");

  const [now, setNow] = useState(new Date());
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dateStr = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(now);

  // const handleSearch = (searchTerm) => {
  //   dispatch(searchCashbookReducer(searchTerm));
  // };

  const handleCreateopen = (scrollType) => () => {
    setOpen(true);
    setScroll(scrollType);
  };

  return (
    <div className="flex flex-col font-primary">
      <div className="w-full text-[14px]">
        <Path />
      </div>

      <div className="flex justify-between items-center">
        <h1 className="text-primary-blue text-[32px] capitalize">{title}</h1>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            <span>{dateStr}</span> <span className="opacity-70">({tz})</span>
          </div>

          {showAddButton && (
            <button
              onClick={handleCreateopen("body")}
              className="bg-primary-red text-white w-[44px] h-[44px] flex justify-center items-center rounded-full shadow-lg"
              aria-label="Add CashBook"
              title="Add CashBook"
            >
              <Add />
            </button>
          )}
        </div>
      </div>

      <CreateCashBook open={open} setOpen={setOpen} scroll={scroll} />
    </div>
  );
};

export default Topbar;
