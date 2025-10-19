import { Box, Stack } from "@mui/system";
import Checkbox from "@mui/material/Checkbox";
import { Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";

export default function TaskBox({
  taskDetails,
  handleRemoveTask,
  showTask,
  setShowTask,
  selectedTaskId,
  setSelectedTaskId,
  handleToggleChecked,
}) {
  if (!taskDetails.task) return null;
  return (
    <>
      <Box
        onClick={(event) => {
          if (event.target.closest("button") || event.target.closest("input"))
            return;
          setSelectedTaskId(taskDetails.id);
          setShowTask((prev) => !prev);
        }}
        sx={{
          display: "flex",
          // justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          height: 54,
          border: 2,
          borderColor: "primary.main",
          borderRadius: 2,
          transition: "height 0.3s ease-in-out",
          // transformOrigin: "center", // grows equally top & bottom
          "&:hover": {
            height: 64, // 150% height
          },
        }}
      >
        <Checkbox
          checked={taskDetails.checked}
          onChange={(e) => {
            e.stopPropagation();
            handleToggleChecked(taskDetails.id);
          }}
          color="primary"
          sx={{ "& .MuiSvgIcon-root": { fontSize: 28 } }}
        />
        <Typography
          sx={{
            textDecoration: taskDetails.checked ? "line-through" : "",
            color: taskDetails.checked ? "text.secondary" : "text.primary",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            flexGrow: 1,
            // mr: 2,
          }}
        >
          {taskDetails.task}
        </Typography>
        {/* </Box> */}

        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            handleRemoveTask(taskDetails.id);
          }}
          aria-label="delete"
          color="primary"
        >
          <CloseIcon />
        </IconButton>
      </Box>
    </>
  );
}
