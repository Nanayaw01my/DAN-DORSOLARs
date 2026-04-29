exports.handler = async (event, context) => {
    // Enable CORS
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, OPTIONS'
    };
    
    // Handle preflight requests
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }
    
    const API_KEY = "UUxubkJza0xmZ0puck5rZ0FNbno";
    const SENDER_ID = "DanDorSolar";
    
    try {
        const params = event.queryStringParameters || {};
        const action = params.action;
        const to = params.to;
        const sms = params.sms;
        
        // Check balance
        if (action === 'check-balance') {
            const balanceUrl = `https://sms.arkesel.com/sms/api?action=check-balance&api_key=${API_KEY}&response=json`;
            const response = await fetch(balanceUrl);
            const data = await response.json();
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(data)
            };
        } 
        // Send SMS
        else if (action === 'send-sms') {
            if (!to || !sms) {
                return {
                    statusCode: 400,
                    headers,
                    body: JSON.stringify({ error: 'Missing to or sms parameter' })
                };
            }
            
            const apiUrl = `https://sms.arkesel.com/sms/api?action=send-sms&api_key=${API_KEY}&to=${to}&from=${SENDER_ID}&sms=${encodeURIComponent(sms)}`;
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(data)
            };
        }
        else {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: 'Invalid action. Use "check-balance" or "send-sms"' })
            };
        }
    } catch (error) {
        console.error('API Error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};