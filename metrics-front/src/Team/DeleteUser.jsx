import React, { useEffect, useState } from "react";
import { Box, Button, Typography, useTheme, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { tokens } from "../theme.jsx";
import { useNavigate, useParams } from "react-router-dom";

const DeleteUser = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const navigate = useNavigate();
  const { id } = useParams(); // Get user ID from the URL

  const [user, setUser] = useState(null); // To store user details
  const [open, setOpen] = useState(false); // For confirmation dialog

  // Fetch user details to show in the confirmation dialog
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(`http://localhost:2000/team/${id}`);
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        } else {
          console.error("Failed to fetch user data:", response.statusText);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [id]);

  // Handle deletion
  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:2000/team/delete/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("User deleted successfully!");
        navigate("/team"); // Redirect back to the Team page
      } else {
        alert("Failed to delete the user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Handle dialog open and close
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box m="20px">
      <Typography variant="h3" color={colors.redAccent[400]} gutterBottom>
        Delete User
      </Typography>

      {user ? (
        <Box>
          <Typography variant="h5" gutterBottom>
            Are you sure you want to delete the following user?
          </Typography>
          <Typography>Name: {user.name}</Typography>
          <Typography>Designation: {user.designation}</Typography>
          <Typography>Phone: {user.phone}</Typography>
          <Typography>Email: {user.email}</Typography>
          <Typography>Access Level: {user.accessLevel}</Typography>

          <Box mt="20px">
            <Button
              onClick={handleOpen}
              sx={{
                backgroundColor: colors.redAccent[400],
                color: colors.grey[100],
                marginRight: "10px",
              }}
            >
              Delete User
            </Button>
            <Button
              onClick={() => navigate("/team")}
              sx={{
                backgroundColor: colors.greenAccent[400],
                color: colors.grey[100],
              }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      ) : (
        <Typography>Loading user data...</Typography>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete the user <strong>{user?.name}</strong>? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
          <Button
            onClick={() => {
              handleDelete();
              handleClose();
            }}
            color="error"
          >
            Confirm Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DeleteUser;
