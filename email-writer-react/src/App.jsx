import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
  Typography,
  IconButton,
  Paper,
} from "@mui/material";
import toast, { Toaster } from "react-hot-toast";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import axios from "axios";

export default function EmailAssistant() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("Professional");
  const [reply, setReply] = useState("");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reply);
    toast("Reply copied to clipboard ✅");
  };

  const generateReply = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/email/generateReply",
        { emailContent, tone }
      );
      setReply(response.data);
    } catch (error) {
      console.error("Error generating reply:", error);
      toast("Something went wrong. Try again.");
    }
  };

  return (
    <>
    <Toaster position="bottom-center" reverseOrder={false} />
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      {/* Header */}
      <Box
        sx={{
          textAlign: "center",
          py: 3,
          mb: 4,
          background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
          color: "white",
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          AI Email Assistant
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 1 }}>
          Generate professional, casual, friendly, or concise email replies in seconds
        </Typography>
      </Box>

      {/* Email Input */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          background: "#e3f2fd", // same as generated reply
          position: "relative",
        }}
      >
        <Typography variant="h6" gutterBottom>
          Original Email
        </Typography>
        <TextField
          placeholder="Paste the original email here..."
          multiline
          rows={6}
          fullWidth
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{
            "& .MuiInputBase-root": {
              backgroundColor: "#ffffff",
              borderRadius: 2,
            },
          }}
        />
      </Paper>


      {/* Tone Selector */}
      <FormControl sx={{ minWidth: 220, mb: 3 }}>
        <InputLabel id="tone-label">Reply Tone</InputLabel>
        <Select
          labelId="tone-label"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          sx={{
            "& .MuiSelect-select": {
              backgroundColor: "#f5f5f5",
              borderRadius: 2,
              py: 1,
            },
          }}
        >
          <MenuItem value="Professional">Professional</MenuItem>
          <MenuItem value="Casual">Casual</MenuItem>
          <MenuItem value="Friendly">Friendly</MenuItem>
          <MenuItem value="Concise">Concise</MenuItem>
        </Select>
      </FormControl>

      {/* Generate Button */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Button
          variant="contained"
          onClick={generateReply}
          disabled={!emailContent}
          sx={{
            px: 5,
            py: 1.5,
            fontWeight: "bold",
            background: "linear-gradient(90deg, #1100ffff 0%, #16a0c3ff 100%)",
            color: "white",
            "&:hover": {
              background: "linear-gradient(90deg, #ff4b2b 0%, #ff416c 100%)",
            },
          }}
        >
          Generate Reply
        </Button>
      </Box>

      {/* Reply Output */}
      {reply && (
        <Paper
          elevation={3}
          sx={{
            p: 3,
            borderRadius: 3,
            background: "#e3f2fd",
            position: "relative",
          }}
        >
          <Typography variant="h6" gutterBottom>
            Generated Reply
          </Typography>
          <TextField
            multiline
            rows={6}
            fullWidth
            value={reply}
            sx={{
              "& .MuiInputBase-root": {
                backgroundColor: "#ffffff",
                borderRadius: 2,
              },
            }}
          />
          <IconButton
            onClick={copyToClipboard}
            sx={{
              position: "absolute",
              top: 15,
              right: 15,
              backgroundColor: "#2575fc",
              color: "white",
              "&:hover": { backgroundColor: "#6a11cb" },
            }}
          >
            <ContentCopyIcon />
          </IconButton>
        </Paper>
      )}
    </Container>
    </>
  );
}
