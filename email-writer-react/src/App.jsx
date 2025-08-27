import React, { useState } from "react";
import { 
  Container, TextField, Button, MenuItem, Select, 
  InputLabel, FormControl, Box, Typography, IconButton 
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import axios from "axios";

export default function EmailAssistant() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("Professional");
  const [reply, setReply] = useState("");

  // Copy reply to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(reply);
    alert("Reply copied to clipboard ✅");
  };

  // Call backend API
  const generateReply = async () => {
    try {
      const response = await axios.post("http://localhost:8080/api/email/generateReply", {
        emailContent: emailContent,
        tone: tone,
      });
      setReply(response.data); 
    } catch (error) {
      console.error("Error generating reply:", error);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        AI Email Assistant
      </Typography>

      {/* Original Email Input */}
      <TextField
        label="Paste Original Email"
        multiline
        rows={6}
        fullWidth
        margin="normal"
        value={emailContent}
        onChange={(e) => setEmailContent(e.target.value)}
      />

      {/* Tone Dropdown */}
      <FormControl fullWidth={false} sx={{ minWidth: 240 }}>
  <InputLabel id="tone-label">Reply Tone</InputLabel>
  <Select
    labelId="tone-label"
    value={tone}
    onChange={(e) => setTone(e.target.value)}
  >
    <MenuItem value="Professional">Professional</MenuItem>
    <MenuItem value="Casual">Casual</MenuItem>
    <MenuItem value="Friendly">Friendly</MenuItem>
    <MenuItem value="Concise">Concise</MenuItem>
  </Select>
</FormControl>

      {/* Generate Button */}
      <Box sx={{ mt: 2 }}>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={generateReply}
          disabled={!emailContent}
        >
          Generate Reply
        </Button>
      </Box>

      {/* Reply TextBox with Copy */}
      {reply && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">Generated Reply</Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <TextField
              multiline
              rows={6}
              fullWidth
              value={reply}
              margin="normal"
            />
            <IconButton onClick={copyToClipboard} sx={{ ml: 1 }}>
              <ContentCopyIcon />
            </IconButton>
          </Box>
        </Box>
      )}
    </Container>
  );
}
