const obtenerIMG = async ({codigoLote}) => {
    const token = "eyJraWQiOiI4YzExOWQyNS05YTVmLTQyZjctYjg4ZS0wMjNhNmUxNzdkZDgiLCJhbGciOiJSUzI1NiJ9.eyJOb21icmUiOiJNQVJDTyBBTlRPTklPLCBTQUFWRURSQSBDQVNUUk8iLCJvd25lciI6IlNJQ1UgLSBBdXRlbnRpY2FjacOzbiIsInN1YiI6IjQ1OTU0NTcxIiwidG9rZW5JZCI6IjAzMTU0YzUwLTZkNDgtNGFlNy1hY2RjLTU1NDVlYjkzNzJkNiIsInJvbGVzIjpbIklOU1BFQ1RPUiIsIlNVUEVSVklTT1IiLCJRQSBJTlRFUk5PIl0sImlzcyI6Imh0dHA6Ly8xNzIuMTYuMTYuMzM6ODA5NSIsImNvZGlnb19vcmdhbml6YWNpb24iOjUsInViaWdlbyI6IjE1MDEzMyIsIm5vbWJyZV9vcmdhbml6YWNpb24iOiJVTklEQUQgRUpFQ1VUT1JBIDAwMyIsImNvZGlnb191c3VhcmlvIjo3LCJub21icmVfcHJvdmVlZG9yIjoiIiwiY29kaWdvX3Byb3ZlZWRvciI6MCwiZGF0ZV9yZXF1ZXN0IjoiMjAyNS0xMi0xOFQyMjo1NzozOC4yNzA5MDgzODMiLCJhdWQiOiJhcHAtbW92aWwtc2ljdSIsIm5iZiI6MTc2NjExNjY1OCwic2NvcGUiOlsicmVhZCIsIndyaXRlIl0sImlkX21vZHVsbyI6MTIsImlkIjoyLCJleHAiOjE3NjYxMzgyNTgsImlhdCI6MTc2NjExNjY1OH0.vhY4QQ3bDjpTPu5V3Tksfoh8JQ_I1YGBmFYnoeDrP0gnOtB2wpIqXUvIRdWWE3Ok1hkZjuCYr798g751B5a9TOCJUfwJu2Q2QIyu6x8pbrYCgt9cWB7HtDbjcKGF0cBUzqz7ZdBSI_hZV97sedirLheJMyDhFDzn_naTE8W-RED80hot8ntkVJWn3Gh2ew5Bl2Q2YJefYA0zr4k00jSz739yGO5Y5QI5I2D9mgYFq-6ac6B4zr_EYOUJPP7cjpACgAtvN-4IQRlG8YrevT0gdl6Dwdqkyj1G2uds7on8e3TrfKXTEl-l_oxE9rhulmioTDQLNphmrF-vinKmN-yFHg";
    try{
        const resp = await fetch(`http://172.16.16.33:8237/lote/foto?codigoLote=${codigoLote}`, {
            method: "GET",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });
        const data = await resp.json();
        console.log("IMG API", data)
        if (data.success === true) {
            return data.data;
        } else {
            console.log("Error IMG: ", data.message);
            return null;
        }
    }catch (e){
        console.log(e);
        return null;
    }
}

export default obtenerIMG;