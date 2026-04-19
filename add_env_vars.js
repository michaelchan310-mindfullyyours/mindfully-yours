(async () => {
  const vars = [
    ["NEXT_PUBLIC_SUPABASE_URL", "https://thwmuuqsbjbdiwalgthi.supabase.co"],
    ["NEXT_PUBLIC_SUPABASE_ANON_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRod211dXFzYmpiZGl3YWxndGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NDkyMTUsImV4cCI6MjA5MjEyNTIxNX0.PMSocqVQT70c2xe3-vy5MIY8vgMm2Ei__JHrOLPsHmc"],
    ["SUPABASE_SERVICE_ROLE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRod211dXFzYmpiZGl3YWxndGhpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjU0OTIxNSwiZXhwIjoyMDkyMTI1MjE1fQ.TDx2ihP7Zox9O5LtGzYh_c5l4LEEv2bWmcnHpEs8Ozg"],
    ["MUX_TOKEN_ID", "9a9c7202-e97f-43da-a70b-cf604cc8ad1b"],
    ["MUX_TOKEN_SECRET", "I2yGfnUfy1NGScoMPPmtaKFK+emCJ3wv6Kgn4QR0B6Rb+Fo5hPop0cURdtCNv4SboXiN53kgAa/"],
    ["MUX_SIGNING_KEY_ID", "W97eSqGKI8iF02c3n801cFGqFxiJgsCcrIXEg01vA9a00ak"],
    ["MUX_SIGNING_KEY_PRIVATE_KEY", "LS0tLS1CRUdJTiBSU0EgUFJJVkFURSBLRVktLS0tLQpNSUlFcEFJQkFBS0NBUUVBd3hwN2Jxa2RldysxRkFuclhabGNESDlIOHp4NjNaa1lHRWIyMW5UekQzUXNkbGRhCndxamxSVThQTTZqY2ZBSmVucW94WGFKbk1QWHBHQXFranVOZC85clNCV2tHakRWamdiWnorSUJpL1NzZTV4NFYKU1VTOFg1TFF2RHM3aTlId0Eyc2FZTEROWlJ2MzBwbnBRL1RQTjZheElMck9CUFROL0ZSeFJDS2Zib3ROdVhpSwpDUDBlNUovZHNCRDVyamhmQUtndGFVSHlXRCtndTdscnJWWnhtam5QLy9aYWxSTXA3bk0xYjUrMys3dmlnWGVZCi94cXZFOU8yelg5U21vc1c1L3NnNkVOVkhNS0FwMkxWVlp3RzJhSjkrY3R4a2x6cmFhT1E2WWhpTG5yYXE5UXEKUGFxdmN6eHJqNzE4NGk4a09Xb2VLemJmWlE2THZtZHhJblJTVHdJREFRQUJBb0lCQUFHMG11UVAzSjA1QUNaeQplS1BMN29LQkF6aHgvblNFSFRKQVBsVjVsblpZSHZmU3dCdDM5TGRXMUxIYTZWMHFYeitZUTM0MW1oemhPelZKClFvZmlrSHZLdnpwYi9ZK05GK3l5ekF4SWdUK3ZGTkJMOHBTVG13V0FNTlBRMmFCbnRyeUNzUEtQYm0zOUs3WGMKNnBFWW5yLzlXQ2NLYk1jUE0rTVlXQml2QytobmRTNStrR0UzNkJ3MmxUYzRMMFRGY3hrWGcvRmNxU09VNG1xZAp3Z2xjRTVsR2EyRDhjcUo0a3ZXRzZnQ2F3ZGFmZncvQmV1UFhObDlkWXNyN2NhdE1EM1ZDMTI2b1EwM0xBQTNGCklrSEFoS3MvZ3NQdVZCak5PR1U1WEFwa1ZhU2xNQnVXTm9yL2pZc1liMzI4TUx2Vm83bXpQelJMUENRTXh1L1cKM1p2SzJ5RUNnWUVBeDV6VncrRGk0UHdhK3d6L1FzQ3hIMUhWMU9BOGhHaW5WSFd4YUJNSU5UanZnVXJKSGR6LwpwRlVRbEwzZUZ4T0N3cWxyWjM2N0lMcFRUUDZqZHZudUZ0S3EwMkJVSkcwRTh2YWFId1VzUXhlZDlMa1ZXdEpKCmxlNldiTmZiYUNET2NrUndMV3VNdzhwSDE4MUowRHNvYUx3OWVNQnhSRi9EYW5NRjMybEc1YVVDZ1lFQStqZVAKbllwSWhNR1V1eHFaUGZMRXJQaUhBb3VJTDBSOHlzNzlaUjA3N3VxZDAzRWlGaFBKbVIzUHJEclp3bk0rdWhpTQo1ZGJSd2RQekNWSWhFLzllWnBGb0JpaUswRDFPNW9UMUwvWFRMUjlIOUwrSEFlTnZKay8yN1pCcWJjeDFRYm9xCkNXTW5hUHl0SFowTzMwa0U4V2d2T0piRDBvMVM3bUFHVytmWEhlTUNnWUVBbm9EakhZOU5tT21YWXhLRy96S1QKY3hOQWdMRXVYTlhkU1N2TG02REJPOEhpTFFCOWdzRWlIaE9OL3c1bGRGMkJ6NkZJTC81cUNTcnJTcEJJclFqNQpEaFpxbno0MmtsWWZQKzZobzFBd1BYWmJieUFvM04xdW9TZTdPdUtNenJwK05DNDBCVjBKZ2M3MkRWNXQ1bk9UCk90ZCsySXUzWlZ2RmlKbWRhREhvb2lFQ2dZRUFtQ1UwdEl5akwrWXRzOStta3A2TnJNZXFBSWdybE9KR0oyUFoKZktSY0R4aW1ReTJsbGxzTjJJYmlBazMrbjFoSUtneEhrSEloTllUVllUT0pYWW1JTTBIelNOdGFIT2xLa3EwQwpFZG1lUU8rbVoxSVdtN1ZabnFnODg1TSt3K2p3MjdpQld4ZnBuTk1YeU12NWdSZjdZM2NBVDU2TkQvaFRGeE5ZCmlvWGNyaFVDZ1lCYW4wTWpUOXRnWFk2K0c0MExyUFVuS1VNWGdPZm93U2RoMFRnRkNNTDhHQmh3V21EVkJoTlgKcUE4WmxJRnFxWGExR2tPWjBhUFlFWEFDYWFlQlUvdytlaUhvbTQwb3k2b0gyR3Zod3hhOEpHZy94OGkyUXU1VAorRG5tWkV0MmpiMTBlUm5uQndpZ1IxVWJiZFFOQjB6S1l5d29qZnIzRkFhb1Zvc3hGTTRWcEE9PQotLS0tLUVORCBSU0EgUFJJVkFURSBLRVktLS0tLQ=="]
  ];

  for (const [key, value] of vars) {
    const keyInput = document.querySelector('input[placeholder="EXAMPLE_NAME"]');
    const valueInput = document.querySelector('input[placeholder="I9JU23NF394R6HH"]');
    
    if (!keyInput || !valueInput) {
      return `Inputs not found for ${key}`;
    }

    keyInput.value = key;
    keyInput.dispatchEvent(new Event('input', { bubbles: true }));
    keyInput.dispatchEvent(new Event('change', { bubbles: true }));

    valueInput.value = value;
    valueInput.dispatchEvent(new Event('input', { bubbles: true }));
    valueInput.dispatchEvent(new Event('change', { bubbles: true }));

    await new Promise(r => setTimeout(r, 200));

    const buttons = Array.from(document.querySelectorAll('button'));
    const addButton = buttons.find(b => b.textContent === 'Add' && b.offsetParent !== null);
    
    if (addButton) {
      addButton.click();
    } else {
      const addMoreButton = buttons.find(b => b.textContent === 'Add More' && b.offsetParent !== null);
      if (addMoreButton) {
        addMoreButton.click();
      } else {
        return `Add button not found for ${key}`;
      }
    }
    
    await new Promise(r => setTimeout(r, 1000));
  }
  return "Finished adding variables";
})()