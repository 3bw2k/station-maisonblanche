import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
    try {
        // Read logo image to encode in Base64 for vCard PHOTO field
        const logoPath = path.join(process.cwd(), 'public', 'logo-station.png');
        let photoBase64 = '';

        if (fs.existsSync(logoPath)) {
            const logoBuffer = fs.readFileSync(logoPath);
            photoBase64 = logoBuffer.toString('base64');
        }

        // Construct RFC 2426 / RFC 6350 compliant vCard string
        const vcardLines = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            'N:;;;;',
            'FN:Station-Service Maison-Blanche',
            'ORG:Station-Service Maison-Blanche',
            'X-ABShowAs:COMPANY',
            'TEL;TYPE=WORK,VOICE;TYPE=PREF:+41227561522',
            'EMAIL;TYPE=WORK,INTERNET:contact@station-maisonblanche.ch',
            'URL:https://station-maisonblanche.ch',
            'X-SOCIALPROFILE;type=facebook;x-user=station_maisonblanche:https://www.facebook.com/profile.php?id=61580606409294',
            'X-SOCIALPROFILE;type=instagram;x-user=station_maisonblanche:https://www.instagram.com/station_maisonblanche',
            'URL;TYPE=Facebook:https://www.facebook.com/profile.php?id=61580606409294',
            'URL;TYPE=Instagram:https://www.instagram.com/station_maisonblanche',
            'ADR;TYPE=WORK,POSTAL,PARCEL:;;Route de Chancy 500;Chancy;GE;1284;Suisse',
            'LABEL;TYPE=WORK,POSTAL,PARCEL:Route de Chancy 500\\n1284 Chancy\\nSuisse',
            'GEO:46.1566898;5.9874275',
            'NOTE:Station-Service Maison-Blanche\\nShop: 7/7\\nCarburant: 24/24\\nLavage: 6h00 - 22h00',
        ];

        if (photoBase64) {
            // Fold base64 string at 75 chars per RFC 2426 specification for iOS parser compatibility
            const photoRaw = `PHOTO;TYPE=PNG;ENCODING=b:${photoBase64}`;
            const foldedPhoto = photoRaw.match(/.{1,75}/g)?.join('\r\n ') || photoRaw;
            vcardLines.push(foldedPhoto);
        }

        vcardLines.push('END:VCARD');

        const vcardString = vcardLines.join('\r\n');

        return new NextResponse(vcardString, {
            headers: {
                'Content-Type': 'text/vcard; charset=utf-8',
                'Content-Disposition': 'inline; filename="station-maisonblanche.vcf"',
                'Cache-Control': 'no-cache',
            },
        });
    } catch (error) {
        console.error('Error generating vCard:', error);
        return new NextResponse('Error generating vCard', { status: 500 });
    }
}
