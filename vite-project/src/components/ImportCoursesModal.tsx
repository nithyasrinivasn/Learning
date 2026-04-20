import { useState } from "react";
import { parseExcel } from "../utils/excel";
import { importCourses } from "../api/courseService";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";

export default function ImportCoursesModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImport = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const data = await parseExcel(file);

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("Excel file is empty");
      }

      if (!("name" in data[0]) || !("cost" in data[0])) {
        throw new Error(
          "Invalid file format. Columns must be: name, cost"
        );
      }

      const payload = data.map((d: any) => ({
        name: String(d.name).trim(),
        cost: Number(d.cost),
      }));

      const invalidRow = payload.find(
        (d) => !d.name || isNaN(d.cost)
      );

      if (invalidRow) {
        throw new Error(
          "Some rows have missing or invalid values"
        );
      }

      const result = await importCourses(payload);

      alert(
        `${result.inserted} added, ${result.skipped} skipped (duplicates)`
      );

      onSuccess();
      onClose();
    } catch (err: any) {
      console.error("Import failed", err);
      setError(err.message || "Failed to import file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Import Courses</DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Upload an Excel file with columns:
            <b> name</b>, <b>cost</b>
          </Typography>

          <Button
            variant="outlined"
            component="label"
            fullWidth
          >
            {file ? file.name : "Choose Excel File"}
            <input
              type="file"
              hidden
              accept=".xlsx,.xls"
              onChange={(e) =>
                setFile(e.target.files?.[0] || null)
              }
            />
          </Button>

          {error && (
            <Typography
              color="error"
              variant="body2"
              sx={{ mt: 2 }}
            >
              {error}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleImport}
          disabled={!file || loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
