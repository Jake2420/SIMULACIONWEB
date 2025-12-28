const obtenerPDF = async ({ codigoUA}) => {
  const tipo = 0;
  const token_pdf = "eyJraWQiOiI4YzExOWQyNS05YTVmLTQyZjctYjg4ZS0wMjNhNmUxNzdkZDgiLCJhbGciOiJSUzI1NiJ9.eyJOb21icmUiOiJNQVJDTyBBTlRPTklPLCBTQUFWRURSQSBDQVNUUk8iLCJvd25lciI6IlNJQ1UgLSBBdXRlbnRpY2FjacOzbiIsInN1YiI6IjQ1OTU0NTcxIiwidG9rZW5JZCI6ImQyMzE2ZDEwLWJkNDQtNDk1Zi05OTIzLWY5MzRhMTRjN2VhNiIsInJvbGVzIjpbIklOU1BFQ1RPUiIsIlNVUEVSVklTT1IiLCJRQSBJTlRFUk5PIl0sImlzcyI6Imh0dHA6Ly8xNzIuMTYuMTYuMzM6ODA5NSIsImNvZGlnb19vcmdhbml6YWNpb24iOjUsInViaWdlbyI6IjE1MDEzMyIsIm5vbWJyZV9vcmdhbml6YWNpb24iOiJVTklEQUQgRUpFQ1VUT1JBIDAwMyIsImNvZGlnb191c3VhcmlvIjo3LCJub21icmVfcHJvdmVlZG9yIjoiIiwiY29kaWdvX3Byb3ZlZWRvciI6MCwiZGF0ZV9yZXF1ZXN0IjoiMjAyNS0xMi0xN1QyMDo0MDoyOS45MjY4MjcxODIiLCJhdWQiOiJhcHAtbW92aWwtc2ljdSIsIm5iZiI6MTc2NjAyMjAyOSwic2NvcGUiOlsicmVhZCIsIndyaXRlIl0sImlkX21vZHVsbyI6MTIsImlkIjoyLCJleHAiOjE3NjYwNDM2MjksImlhdCI6MTc2NjAyMjAyOX0.KaWQMZ2RacPsYxryy-xm3cqokw4JDB9ggiEka5d2afKIIuxgFJ0xK04suMJsRMr1nqDhB0SxzwK03LcL72wcbaXctwyc91APaOHBR5EoonSu36fuNtGYqz-jeFYNWGCQGhXRYICwORhV7Qy8DVSNtHFKPYEl2lxssPC3Soil8BpZF8RI8DeurlWKYl2hUvCOsBhmD27yMaxCD9JIa6DzeyXHEgzKpMF6mjH1-gho1XEspy_pB_gRLOXmK_k4m87IT-XmZhb83ZtdBhc1cPtwk8m05s9q36q-ODrxwU9Rvdj3zAtmREKW0ytChrAQ3q16Wh4Jti45OC0clxvDsTBYXw";
  try {
    const resp = await fetch("http://172.16.16.33:8085/unidadAdmin/individual/generarFichaPdf", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token_pdf}`
      },
      body: JSON.stringify({ 
        "codigoUnidadAdministrativa":codigoUA, 
        "tipo": tipo 
      }),
    });

    const data = await resp.json();
    if (data.success === true) {
      return data.data;
    } else {
      console.log("Error wa: ", data.message);
      return null;
    }
  } catch (e) {
    console.log("Error fetching PDF: ", e);
    return null;
  }
};

export default obtenerPDF;