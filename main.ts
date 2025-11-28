import axios from axios

async function getCompanies(webhookUrl: string, count: number = 10000): Promise<any[]> {
    let allCompanies: any[] = [];
    let start = 0;
    
    try {
        while (allCompanies.length < count) {
            const response = await axios.post(`${webhookUrl}crm.company.list`, {
                start: start,
                select: ["ID", "TITLE"]
            });

            if (!response.data || !response.data.result) break;
            
            const companies = response.data.result;
            if (companies.length === 0) break;
            
            allCompanies = allCompanies.concat(companies);
            start += companies.length;
            
            if (companies.length < 50) break;
            
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        return allCompanies.slice(0, count);
    } catch (error) {
        const err = error as Error;
        console.error('Error:', err.message);
        return [];
    }
}

const WEBHOOK = '';
getCompanies(WEBHOOK, 10000).then(companies => {
    console.log(companies);
});