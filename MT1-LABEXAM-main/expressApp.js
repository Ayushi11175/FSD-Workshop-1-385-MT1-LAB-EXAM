
import express from 'express';

const app = express();

// JSON middleware
app.use(express.json());



// Sample employee tasks
let tasks = [
    {
        id: 1,
        taskName: "Develop Login Page",
        assignedTo: "Rahul Sharma",
        status: "Pending",
        priority: "High"
    },
    {
        id: 2,
        taskName: "Design Homepage",
        assignedTo: "Amit Kumar",
        status: "Completed",
        priority: "Medium"
    },
    {
        id: 3,
        taskName: "Test Application",
        assignedTo: "Priya Singh",
        status: "In Progress",
        priority: "Low"
    }
];

// GET all tasks
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
    
// GET: Retrieve task by ID
app.get('/tasks/:id', (req, res) => {

    // Get ID from URL
    const taskId = Number(req.params.id);

    // Find task in array
    const task = tasks.find(t => t.id === taskId);

    // Check if task exists
    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    // Send task details
    res.status(200).json(task);

});

});

 // POST: Add a new employee task
app.post('/tasks', (req, res) => {

    // Get task details from request body
    const newTask = req.body;

    // Validate required fields
    const { id, taskName, assignedTo, status, priority } = newTask;

    if (
        id === undefined || id === null ||
        !taskName?.trim() ||
        !assignedTo?.trim() ||
        !status?.trim() ||
        !priority?.trim()
    ) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    // Check duplicate ID
    if (tasks.some(task => task.id === id)) {
        return res.status(409).json({
            message: 'Task ID already exists'
        });
    }

    // Add new task to array
    tasks.push(newTask);

    // Send success response
    res.status(201).json({
        message: 'Task added successfully',
        task: newTask
    });

});

// PUT: Update an existing task
app.put('/tasks/:id', (req, res) => {

    // Get task ID from URL
    const taskId = Number(req.params.id);

    // Find task index
    const taskIndex = tasks.findIndex(
        task => task.id === taskId
    );

    // Check if task exists
    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    // Get updated details
    const { taskName, assignedTo, status, priority } = req.body;

    // Validate fields
    if (
        typeof taskName !== 'string' || !taskName.trim() ||
        typeof assignedTo !== 'string' || !assignedTo.trim() ||
        typeof status !== 'string' || !status.trim() ||
        typeof priority !== 'string' || !priority.trim()
    ) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    // Update existing task
    tasks[taskIndex] = {
        id: taskId,
        taskName,
        assignedTo,
        status,
        priority
    };

    // Send response
    res.status(200).json({
        message: 'Task updated successfully',
        task: tasks[taskIndex]
    });

});

// DELETE: Remove an existing task
app.delete('/tasks/:id', (req, res) => {

    // Get task ID from URL
    const taskId = Number(req.params.id);

    // Find task index
    const taskIndex = tasks.findIndex(
        task => task.id === taskId
    );

    // Check if task exists
    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    // Delete task from array
    tasks.splice(taskIndex, 1);

    // Send success response
    res.status(200).json({
        message: 'Task deleted successfully'
    });

});


// Start server
app.listen(4000, () => {
    console.log('Express Server running at http://localhost:4000');
});
