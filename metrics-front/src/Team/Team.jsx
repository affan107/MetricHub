import React, { useState, useEffect } from "react";
import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../theme.jsx";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import Header from "../components/Header.jsx";
import { useNavigate } from "react-router-dom";

const Team = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const navigate = useNavigate();

  const [teamData, setTeamData] = useState([]); // State to store fetched data
  const [loading, setLoading] = useState(true); // State for loading status

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "designation",
      headerName: "Designation",
      flex: 1,
    },
    {
      field: "phone",
      headerName: "Phone Number",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },
    {
      field: "accessLevel",
      headerName: "Access Level",
      flex: 1,
      renderCell: ({ row: { accessLevel } }) => {
        return (
          <Box
            width="100%"
            height="100%"
            m="0 auto"
            p="5px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            backgroundColor={
              accessLevel === "admin"
                ? colors.greenAccent[600]
                : accessLevel === "manager"
                ? colors.greenAccent[700]
                : colors.greenAccent[700]
            }
            borderRadius="4px"
          >
            {accessLevel === "admin" && <AdminPanelSettingsOutlinedIcon />}
            {accessLevel === "manager" && <SecurityOutlinedIcon />}
            {accessLevel === "user" && <LockOpenOutlinedIcon />}
            <Typography color={colors.grey[100]} sx={{ ml: "5px" }}>
              {accessLevel}
            </Typography>
          </Box>
        );
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.5,
      sortable: false,
      renderCell: (params) => {
        const isAdmin = params.row.accessLevel === "admin"; // Check if the access level is 'admin'

if (!isAdmin) 
  {
return (
        <Box display="flex" justifyContent="center" width="100%">
          <IconButton
            onClick={() => navigate(`/team/edit/${params.row.id}`)}
            
            sx={{
              color: colors.blueAccent[700],
              "&:hover": { color: colors.greenAccent[400] },
            }}
          >
            <EditOutlinedIcon />
          </IconButton>
          <IconButton
            onClick={() => navigate(`/team/delete/${params.row.id}`)} // Redirect to DeleteUser page
           
            sx={{
              color: colors.redAccent[400],
              "&:hover": { color: colors.redAccent[600] },
            }}
          >
            <DeleteOutlinedIcon />
          </IconButton>
        </Box>
      );
      }
      return null;
  },
  },
  ];

  // Fetch team data from backend
  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const response = await fetch("http://localhost:2000/team"); // Your backend endpoint
        if (response.ok) {
          const data = await response.json();
          setTeamData(data); // Store fetched data
        } else {
          console.error("Failed to fetch data:", response.statusText);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // Stop loading spinner
      }
    };

    fetchTeamData();
  }, []); // Empty dependency array ensures this runs once on component mount

  return (
    <Box m="20px">
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Header title="TEAM" subtitle="Managing the Team Members" />
        <Box>
          <Button
            sx={{
              backgroundColor: colors.blueAccent[700],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
              marginTop: "-40px",
            }}
            onClick={() => navigate("/team/add-user")}
          >
            <AddOutlinedIcon sx={{ mr: "10px" }} />
            Add new member
          </Button>
        </Box>
      </Box>
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": {
            border: "none",
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "none",
          },
          "& .name-column--cell": {
            color: colors.greenAccent[300],
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[700],
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`,
          },
        }}
      >
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <DataGrid
            checkboxSelection
            rows={teamData} // Fetched data passed here
            columns={columns}
            getRowId={(row) => row.email} // Ensure rows use a unique ID
          />
        )}
      </Box>
    </Box>
  );
};

export default Team;
