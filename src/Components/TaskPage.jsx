import { Box, Button, Stack, Typography } from "@mui/material";

import ClickAwayListener from "@mui/material/ClickAwayListener";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import TextField from "@mui/material/TextField";

import { useEffect, useState } from "react";
import { green, red } from "@mui/material/colors";
import { useTheme } from "@mui/material/styles";
import { format } from "date-fns";

export default function TaskPage({
  taskFromInput,
  selectedTaskId,
  handleUpdate,
  handleToggleChecked,
}) {
  // const d = format(taskFromInput.createdAt, "yyyy")
  // console.log("d => ", d);
  const form = taskFromInput.find((task) => task.id === selectedTaskId);

  const d = form ? format(form.createdAt, "yyyy LLL dd, HH:mm") : "";
  const [open, setOpen] = useState(true);
  const [currentTaskText, setCurrentTaskText] = useState("");
  const [currentTitle, setCurrentTitle] = useState("");
  const [currentChecked, setCurrentChecked] = useState(false);

  useEffect(() => {
    const task = taskFromInput.find((task) => task.id === selectedTaskId);
    if (task) {
      setCurrentTaskText(task.task);
      setCurrentTitle(task.title);
      setCurrentChecked(task.checked);
    }
  }, [taskFromInput, selectedTaskId]);
  const handleChange = (event) => {
    setCurrentTaskText(event.target.value);
  };
  const handleChangeTitle = (event) => {
    setCurrentTitle(event.target.value);
  };
  const theme = useTheme();
  return (
    <>
      {open && (
        <Stack
          className="flex absolute h-full w-[100%] justify-center items-center backdrop-blur-xs "
          sx={{ zIndex: 9999 }}
        >
          <ClickAwayListener
            onClickAway={() => {
              setOpen(false);
              handleUpdate(selectedTaskId, currentTaskText, currentTitle, currentChecked);
            }}
          >
            <div className="w-full">
              <TextField
                variant="standard"
                placeholder="Enter title..."
                value={currentTitle}
                onChange={handleChangeTitle}
                InputProps={{
                  disableUnderline: true,
                  sx: {
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                  },
                  inputProps: {
                    style: {
                      textAlign: "center",
                    },
                  },
                }}
                sx={{
                  textAlign: "center",
                }}
                fullWidth
              />

              <Box className="w-full border rounded-2xl p-4 ">
                <TextareaAutosize
                  value={currentTaskText}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md resize-none"
                  minRows={4}
                  style={{ background: theme.palette.background.default }}
                />
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Button
                    onClick={() => setCurrentChecked((prev) => !prev)}
                    variant="contained"
                    sx={{
                      bgcolor: currentChecked ? green[100] : red[100],
                      color: currentChecked ? green[900] : red[900],
                      fontWeight: "bold",
                      borderRadius: "8px",
                    }}
                  >
                    {currentChecked ? "Completed" : "Not Completed"}
                  </Button>
                  <Typography>{d}</Typography>
                </Stack>
              </Box>
            </div>
          </ClickAwayListener>
        </Stack>
      )}
    </>
  );
}
