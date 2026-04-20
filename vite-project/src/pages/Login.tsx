import { Descope } from "@descope/react-sdk";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { setUser } from "../features/userSlice";

import { Box, Paper, Typography } from "@mui/material";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleSuccess = async (e: any) => {
    const { user, sessionJwt } = e.detail;

    // ✅ Store user in backend (DB)
    await fetch("http://127.0.0.1:8000/auth/descope", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${sessionJwt}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        given_name: user.givenName,
        middle_name: user.middleName || null,
        family_name: user.familyName,
      }),
    });

    // ✅ Store user in Redux (IMPORTANT)
    dispatch(
      setUser({
        email: user.email,
        name: user.givenName, // ✅ from DB / Descope
        userId: user.userId,
      })
    );

    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f5f7fb",
      }}
    >
      <Paper sx={{ width: 420, p: 4, borderRadius: 2 }} elevation={6}>
        <Typography
          variant="h5"
          align="center"
          sx={{ mb: 1, fontWeight: 600 }}
        >
          Welcome Back
        </Typography>

        <Typography
          variant="body2"
          align="center"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Sign in to continue
        </Typography>

        <Descope
          flowId="step-up"
          onSuccess={handleSuccess}
          onError={(e) => console.error("Login error", e)}
        />
      </Paper>
    </Box>
  );
}