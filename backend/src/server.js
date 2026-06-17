import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import { mapToDomainInfoDTO } from "./helper.js";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
    origin: "*"
}));
app.use(express.json());

app.use(rateLimit({
    windowMs: 60 * 1000,
    max: 50
}));


// endpoint to check domain availability and get RDAP data
app.get("/availability", async (req, res) => {
    const domain = req.query.domain?.trim().toLowerCase();
    if (!domain) {
        return res.status(400).json({ error: "Domain is required" });
    }

    try {
        const response = await axios.post(
            "https://api.ote-godaddy.com/v1/domains/available?checkType=FULL",
            [domain],
            {
                headers: {
                    Authorization: `sso-key ${process.env.GODADDY_API_KEY}:${process.env.GODADDY_API_SECRET}`,
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }
        );
        // console.log("Godaddy Response:");
        // console.log(response.data);

        // console.log("------------------------------------------------");

        const rdapResponse = await axios.get(`https://rdap.org/domain/${domain}`);
        // console.log("RDAP Response:");
        // console.log(rdapResponse.data);

        
        const domainInfo = mapToDomainInfoDTO(rdapResponse.data, response.data.domains[0].available,);
        domainInfo.definitive = response.data.domains[0].definitive;
        res.json(domainInfo);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
    
});
    


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
}); 