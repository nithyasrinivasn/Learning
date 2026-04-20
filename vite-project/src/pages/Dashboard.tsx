import { useEffect, useState } from "react";
import {
  getCourses,
  getAllCourses,
  addCourse,
  deleteCourse,
  Course,
} from "../api/courseService";
import ImportCoursesModal from "../components/ImportCoursesModal";
import { exportToExcel } from "../utils/excel";
import Navbar from "../components/Navbar";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  TextField,
  Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Dashboard() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 5;
  const loadCourses = () => {
    getCourses(page, limit).then((res) => {
      setCourses(res.data);
      setTotal(res.total);
    });
  };

  useEffect(() => {
    loadCourses();
  }, [page]);

  const handleAdd = async () => {
    if (!name || !cost) return;
    await addCourse({ name, cost: Number(cost) });
    setName("");
    setCost("");
    loadCourses();
  };

  const handleExportExcel = async () => {
    const allCourses = await getAllCourses();
    exportToExcel(allCourses);
  };

  const handleDelete = async (id: number) => {
    await deleteCourse(id);
    loadCourses();
  };

  return (
    <>
      <Navbar />
      <Box
        sx={{
          maxWidth: "1000px",
          mx: "auto",
          mt: 5,
          p: 4,
          bgcolor: "#ffffff",
          borderRadius: 2,
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
          <Typography variant="h5">Courses</Typography>

          <Box>
            <Button
              variant="contained"
              sx={{ mr: 1 }}
              onClick={handleExportExcel}
            >
              Export Excel
            </Button>

            <Button variant="outlined" onClick={() => setShowImport(true)}>
              Import Excel
            </Button>
          </Box>
        </Box>
        {showImport && (
          <ImportCoursesModal
            onClose={() => setShowImport(false)}
            onSuccess={loadCourses}
          />
        )}
        <TableContainer component={Paper}>
          <Table
            stickyHeader
            size="small"
            sx={{ fontSize: 14 }}
          >
            <TableHead>
              <TableRow>
                <TableCell sx={{ py: 1 }}>
                  <b>Course Name</b>
                </TableCell>
                <TableCell sx={{ py: 1 }}>
                  <b>Cost (₹)</b>
                </TableCell>
                <TableCell sx={{ py: 1 }} align="center">
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {courses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 2 }}>
                    No courses found
                  </TableCell>
                </TableRow>
              ) : (
                courses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell sx={{ py: 1 }}>
                      {course.name}
                    </TableCell>

                    <TableCell sx={{ py: 1 }}>
                      ₹{course.cost}
                    </TableCell>

                    <TableCell sx={{ py: 0.5 }} align="center">
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(course.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 3,
          }}
        >
          <IconButton
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
          >
            <ArrowBackIcon />
          </IconButton>

          <Typography sx={{ mx: 2 }}>
            Page {page}
          </Typography>

          <IconButton
            onClick={() => setPage((p) => p + 1)}
            disabled={page * limit >= total}
          >
            <ArrowForwardIcon />
          </IconButton>
        </Box>
        <Box
          sx={{
            mt: 4,
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <TextField
            label="Course Name"
            value={name}
            size="small"
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Cost"
            type="number"
            size="small"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />

          <Button variant="contained" onClick={handleAdd}>
            Add Course
          </Button>
        </Box>
      </Box>
    </>
  );
}