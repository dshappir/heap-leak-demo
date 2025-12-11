#!/usr/bin/env node

import express from 'express';

const app = express();
const PORT = 3000;

// This array will grow indefinitely, causing a memory leak
// Each request adds data that is never cleaned up
const leakedData = [];

// Counter to track requests
let requestCount = 0;

// GET endpoint that triggers the memory leak
app.get('/', (req, res) => {
    requestCount++;

    // Allocate 64KB of objects on the heap to leak
    const data = Array.from({ length: 64 * 1024 }, () => ({
        a: Math.random(),
        b: Math.random(),
        c: Math.random(),
    }));

    leakedData.push({
        id: requestCount,
        timestamp: Date.now(),
        data,
    });

    status(res, 'Memory leak triggered!');

    console.log(`💧 Leak: ${leakedData.length}`);
});

// Health check endpoint (doesn't trigger leak)
app.get('/health', (req, res) => {
    status(res, 'Health check');
});

function status(res, message) {
    const memUsage = process.memoryUsage();
    res.json({
        status: 'ok',
        message,
        requestCount,
        leakedDataCount: leakedData.length,
        uptime: process.uptime(),
        memoryUsage: {
            rss: `${Math.round(memUsage.rss / 1024 / 1024)} MB`,
            heapTotal: `${Math.round(memUsage.heapTotal / 1024 / 1024)} MB`,
            heapUsed: `${Math.round(memUsage.heapUsed / 1024 / 1024)} MB`,
        },
    });
}

// Start server
app.listen(PORT, () => {
    console.log(`🚨 Memory Leak Demo Server running on http://localhost:${PORT}`);
    console.log(`📊 PID: ${process.pid}`);
    console.log('');
    console.log('⚠️  WARNING: This app intentionally leaks memory!');
    console.log('');
    console.log('📋 Endpoints:');
    console.log(`   GET  http://localhost:${PORT}/        - Triggers memory leak`);
    console.log(`   GET  http://localhost:${PORT}/health   - Health check (no leak)`);
    console.log('');
    console.log('🔬 To capture heap dump:');
    console.log('   1. Open Chrome DevTools: chrome://inspect');
    console.log('   2. Click "inspect" next to this Node.js process');
    console.log('   3. Go to Memory tab');
    console.log('   4. Take a heap snapshot');
    console.log('   5. Send GET requests to trigger the leak');
    console.log('   6. Take another heap snapshot and compare');
    console.log('');
    console.log('💡 Tip: Use curl or browser to send requests:');
    console.log(`   curl http://localhost:${PORT}/`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n🛑 Shutting down...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down...');
    process.exit(0);
});
