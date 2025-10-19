import { Stack } from "@mui/system";
import Input from "@mui/material/Input";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";

export default function AddTask({ setTaskFromInput, taskFromInput }) {
  const [task, setTask] = useState("");

  const handleTaskInput = (event) => {
    setTask(event.target.value);
  };
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      spacing={1}
      sx={{ width: "100%" }}
    >
      <Input
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (task.trim() === "") return;
            setTaskFromInput((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                task: task,
                createdAt: new Date().toISOString(),
                title: "",
                checked: false
              },
            ]);
            setTask("");
          }
        }}
        value={task}
        onChange={handleTaskInput}
        placeholder="Add new task"
        sx={{
          width: "85%",
          px: 2,
          "&:before": {
            borderBottomColor: "text.secondary",
          },
        }}
      />
      <Button
        onClick={() => {
          if (task.trim() === "") return;
          setTaskFromInput((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              task: task,
              createdAt: new Date().toISOString(),
              title: "",
              checked: false
            },
          ]);
          setTask("");
        }}
        variant="contained"
        className="w-14 h-14"
        sx={{ borderRadius: 4 }}
      >
        <AddIcon fontSize="large" />
      </Button>
    </Stack>
  );
}
