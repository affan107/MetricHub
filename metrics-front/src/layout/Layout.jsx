import React from "react";
import { Box } from "@mui/material";
import Sidebar from "../scenes/global/Sidebar";
import Topbar from "../scenes/global/Topbar";

const Layout = ({ children }) => {
  const [isSidebar, setIsSidebar] = React.useState(true);

  return (
    <Box className="app">
      <Sidebar isSidebar={isSidebar} />
      <main className="content">
        <Topbar setIsSidebar={setIsSidebar} />
        {children}
      </main>
    </Box>
  );
};

export default Layout;
