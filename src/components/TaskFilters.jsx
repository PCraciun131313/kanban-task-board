import { Grid, TextField, MenuItem, Button } from '@mui/material'
import { Add } from '@mui/icons-material'

function TaskFilters({ filters, tags, onChange, onAddTask }) {
  function resetFilters() {
    onChange({
      search: '',
      priority: '',
      tag: '',
    })
  }

  return (
    <Grid
      container
      spacing={2}
      sx={{ alignItems: 'center', mb: 3 }}
    >
      <Grid size={{ xs: 12, sm: 12, md: 4 }}>
        <TextField
          id="search-tasks"
          name="search"
          label="Search tasks"
          placeholder="Title or description"
          value={filters.search}
          onChange={(event) =>
            onChange({ ...filters, search: event.target.value })
          }
          size="small"
          fullWidth
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 2 }}>
        <TextField
          id="filter-priority"
          name="priority"
          select
          label="Priority"
          value={filters.priority}
          onChange={(event) =>
            onChange({ ...filters, priority: event.target.value })
          }
          slotProps={{
            inputLabel: { shrink: true },
            select: { displayEmpty: true },
          }}
          size="small"
          fullWidth
        >
          <MenuItem value="">All priorities</MenuItem>
          <MenuItem value="low">Low</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="high">High</MenuItem>
        </TextField>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 2 }}>
        <TextField
          id="filter-tag"
          name="tag"
          select
          label="Tag"
          value={filters.tag}
          onChange={(event) =>
            onChange({ ...filters, tag: event.target.value })
          }
          slotProps={{
            inputLabel: { shrink: true },
            select: { displayEmpty: true },
          }}
          size="small"
          fullWidth
        >
          <MenuItem value="">All tags</MenuItem>

          {tags.map((tag) => (
            <MenuItem key={tag} value={tag}>
              {tag}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      <Grid size={{ xs: 6, md: 2 }}>
        <Button
          variant="outlined"
          color="inherit"
          onClick={resetFilters}
          sx={{ minHeight: 40 }}
          fullWidth
        >
          Reset Filters
        </Button>
      </Grid>

      <Grid size={{ xs: 6, md: 2 }}>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={onAddTask}
          sx={{ minHeight: 40 }}
          fullWidth
        >
          Add Task
        </Button>
      </Grid>
    </Grid>
  )
}

export default TaskFilters