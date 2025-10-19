import { Stack } from "@mui/system";
import "./App.css";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ThemeSwitch from "./Components/ThemeSwitch";
import { useEffect, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import AddTask from "./Components/AddTask";
import TaskBox from "./Components/TaskBox";
import TaskPage from "./Components/TaskPage";

function App() {
  const [mode, setMode] = useState(
    () => localStorage.getItem("themeMode") || "light"
  );
  useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);
  const theme = createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: {
              main: "#333333",
            },
            secondary: {
              main: "#9E9E9E",
            },
            background: {
              default: "#FFFFFF",
              paper: "#FFFFFF",
            },
            text: {
              primary: "#333333",
              secondary: "#9E9E9E",
            },
          }
        : {
            primary: {
              main: "#FFFFFF",
            },
            secondary: {
              main: "#9F9F9F",
              hover: "#6F6F6F",
            },
            background: {
              default: "#333333",
              paper: "#333333",
            },
            text: {
              primary: "#FFFFFF",
              secondary: "#9F9F9F",
            },
          }),
    },
  });
  const [taskFromInput, setTaskFromInput] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskFromInput));
  }, [taskFromInput]);
  const handleRemoveTask = (taskId) => {
    setTaskFromInput((prev) => prev.filter((t) => t.id != taskId));
  };
  const [showTask, setShowTask] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(0);
  const handleUpdate = (id, newText, newTitle, newChecked) =>
    setTaskFromInput((prev) =>
      prev.map((t) =>
        t.id === id &&
        (t.task != newText || t.title != newTitle || t.checked != newChecked)
          ? {
              ...t,
              task: newText,
              createdAt: new Date().toISOString(),
              title: newTitle,
              checked: newChecked,
            }
          : t
      )
    );
  const handleToggleChecked = (taskId) => {
    setTaskFromInput((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, checked: !task.checked } : task
      )
    );
  };
  // const [taskDetails, setTaskDetails] = useState("");
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container
          color="#333333"
          maxWidth="sm"
          className="flex flex-col justify-center items-center h-screen gap-5 relative"
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            width="100%"
            alignItems="center"
          >
            <Typography
              className=""
              variant="h1"
              component="h1"
              sx={{ fontSize: 24, fontWeight: "bold" }}
            >
              Your Today’s Task
            </Typography>
            <ThemeSwitch mode={mode} setMode={setMode} />
          </Stack>
          <AddTask
            taskFromInput={taskFromInput}
            setTaskFromInput={setTaskFromInput}
          />
          <Stack
            maxHeight="80vh"
            overflow="auto"
            spacing={2}
            width="100%"
            className="scroll-smooth pr-4 mt-4"
            sx={{
              "&::-webkit-scrollbar": {
                width: "12px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "primary.main",
                borderRadius: "8px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "secondary.main",
                borderRadius: "8px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "secondary.hover",
                borderRadius: "8px",
              },
            }}
          >
            {taskFromInput.map((task) => (
              <TaskBox
                handleToggleChecked={handleToggleChecked}
                showTask={showTask}
                setShowTask={setShowTask}
                key={task.id}
                taskDetails={task}
                handleRemoveTask={handleRemoveTask}
                selectedTaskId={selectedTaskId}
                setSelectedTaskId={setSelectedTaskId}
              />
            ))}
          </Stack>
          {showTask && (
            <TaskPage
              handleToggleChecked={handleToggleChecked}
              handleUpdate={handleUpdate}
              selectedTaskId={selectedTaskId}
              taskFromInput={taskFromInput}
            />
          )}
        </Container>
      </ThemeProvider>
    </>
  );
}

export default App;
