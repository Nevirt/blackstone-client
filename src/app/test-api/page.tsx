'use client';

import React, { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';

export default function TestApiPage() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testDirectFetch = async () => {
    setLoading(true);
    setResult('Testing direct fetch...');
    
    try {
      const response = await fetch('http://localhost:5155/api/productos', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setResult(`✅ Direct fetch SUCCESS: ${JSON.stringify(data, null, 2)}`);
      } else {
        setResult(`❌ Direct fetch FAILED: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      setResult(`❌ Direct fetch ERROR: ${error}`);
    }
    
    setLoading(false);
  };

  const testAxios = async () => {
    setLoading(true);
    setResult('Testing axios...');
    
    try {
      const axios = (await import('axios')).default;
      const response = await axios.get('http://localhost:5155/api/productos', {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      setResult(`✅ Axios SUCCESS: ${JSON.stringify(response.data, null, 2)}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const errorCode = (error as { code?: string }).code || 'Unknown';
      const responseStatus = (error as { response?: { status?: number } }).response?.status || 'Unknown';
      setResult(`❌ Axios ERROR: ${errorMessage}\nCode: ${errorCode}\nResponse: ${responseStatus}`);
    }
    
    setLoading(false);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        API Connection Test
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <Button 
          variant="contained" 
          onClick={testDirectFetch} 
          disabled={loading}
          sx={{ mr: 2 }}
        >
          Test Direct Fetch
        </Button>
        
        <Button 
          variant="contained" 
          onClick={testAxios} 
          disabled={loading}
        >
          Test Axios
        </Button>
      </Box>

      <Paper sx={{ p: 2, minHeight: 200 }}>
        <Typography variant="h6" gutterBottom>
          Result:
        </Typography>
        <pre style={{ whiteSpace: 'pre-wrap', fontSize: '12px' }}>
          {loading ? 'Loading...' : result}
        </pre>
      </Paper>
    </Box>
  );
} 