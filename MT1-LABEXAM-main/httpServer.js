
import http from 'http';
import fs from 'fs';

// Employee task records
let tasks = [
    {
        id: 1,
        taskName: "Develop Login Page",
        assignedTo: "Rahul Sharma",
        status: "Pending"
    },
    {
        id: 2,
        taskName: "Design Homepage",
        assignedTo: "Amit Kumar",
        status: "Completed"
    },
    {
        id: 3,
        taskName: "Test Application",
        assignedTo: "Priya Singh",
        status: "In Progress"
    }
];

// Create HTTP server
const server = http.createServer((req, res) => {

    // Route 1: Welcome page
    if (req.method === 'GET' && req.url === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Welcome to Employee Task Management</h1>
            <p>Manage employee tasks easily.</p>
        `);
    }

    // Route 2: Get all tasks
    else if (req.method === 'GET' && req.url === '/tasks') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(tasks));
    }

    // Route 3: About application
    else if (req.method === 'GET' && req.url === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        res.end('Employee Task Management Application using Node.js.');
    }
    
    // Route: Serve HTML file using FS module
    else if (req.method === 'GET' && req.url === '/home') {

        fs.readFile('public/index.html', 'utf8', (err, data) => {

            if (err) {

                res.writeHead(500, {
                    'Content-Type': 'text/plain'
                });

                res.end('Internal Server Error: Unable to read HTML file');

                return;
            }

            res.writeHead(200, {
                'Content-Type': 'text/html'
            });

            res.end(data);

        });

    }


    // Route 4: Add new task using POST
    else if (req.method === 'POST' && req.url === '/add-task') {

        let body = '';
        

        // Receive incoming data
        req.on('data', (chunk) => {
            body += chunk;
        });

        // Process data after receiving completely
        req.on('end', () => {

            const { id, taskName, assignedTo, status } = newTask;

if (
    id === undefined || id === null ||
    typeof taskName !== 'string' || !taskName.trim() ||
    typeof assignedTo !== 'string' || !assignedTo.trim() ||
    typeof status !== 'string' || !status.trim()
) {

    res.writeHead(400, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
        message: 'All fields are required and must be valid'
    }));

    return;
}

try {

    const newTask = JSON.parse(body);

    // Validation and insertion logic here

}
catch (error) {

    res.writeHead(400, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
        message: 'Invalid JSON data'
    }));
}
            try {
            

                const newTask = JSON.parse(body);

                // Validate required fields
                const { id, taskName, assignedTo, status } = newTask;

                if (
                    id === undefined || id === null ||
                    !taskName?.trim() ||
                    !assignedTo?.trim() ||
                    !status?.trim()
                ) {

                    res.writeHead(400, {
                        'Content-Type': 'application/json'
                    });

                    res.end(JSON.stringify({
                        message: 'All fields are required'
                    }));

                    return;
                }

                // Check duplicate ID
                if (tasks.some(task => task.id === id)) {

                    res.writeHead(409, {
                        'Content-Type': 'application/json'
                    });

                    res.end(JSON.stringify({
                        message: 'Task ID already exists'
                    }));

                    return;
                }
                

                // Add task to array
                tasks.push(newTask);

                res.writeHead(201, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Task added successfully',
                    task: newTask
                }));

            }
            catch (error) {

                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Invalid JSON data'
                }));
            }

        });

    }
   

    // Invalid route
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 - Page Not Found');
    }

});

// Start server
server.listen(3000, () => {
    console.log('HTTP Server running at http://localhost:3000');
});
