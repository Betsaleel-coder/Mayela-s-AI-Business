import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BRANDING_KEY = 'MAYELA_BRANDING';

export type DocItem = {
  name: string;
  qty: number;
  price: number;
};

export const generateDocumentPDF = async (
  title: string,
  content: string | DocItem[],
  type: 'invoice' | 'proposal' | 'contract' = 'proposal'
) => {
  try {
    const brandingData = await AsyncStorage.getItem(BRANDING_KEY);
    const branding = brandingData ? JSON.parse(brandingData) : {
      businessName: 'Mayela Entrepreneur',
      address: 'Kinshasa, RDC',
      siret: 'RDC-XXXX-XXXX',
      logo: null
    };

    const headerHtml = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; border-bottom: 2px solid #00372c; padding-bottom: 20px;">
        <div>
          ${branding.logo ? `<img src="${branding.logo}" style="width: 80px; height: 80px; border-radius: 12px; margin-bottom: 10px;" />` : ''}
          <h1 style="color: #00372c; margin: 0; font-family: 'Helvetica';">${branding.businessName}</h1>
          <p style="color: #666; font-size: 12px; margin: 5px 0;">${branding.address}</p>
          <p style="color: #666; font-size: 12px; margin: 0;">ID: ${branding.siret}</p>
        </div>
        <div style="text-align: right;">
          <h2 style="color: #fcaa33; margin: 0; text-transform: uppercase;">${title}</h2>
          <p style="color: #666; font-size: 12px; margin-top: 10px;">Date: ${new Date().toLocaleDateString('fr-FR')}</p>
          <p style="color: #666; font-size: 12px; margin: 0;">Référence: #MAY-${Math.floor(Math.random() * 10000)}</p>
        </div>
      </div>
    `;

    let mainContentHtml = '';

    if (Array.isArray(content)) {
      // Table for Invoice/Proposal
      mainContentHtml = `
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <thead>
            <tr style="background-color: #f7faf8; text-align: left;">
              <th style="padding: 12px; border-bottom: 1px solid #ddd; color: #00372c;">Description</th>
              <th style="padding: 12px; border-bottom: 1px solid #ddd; color: #00372c; text-align: center;">Qté</th>
              <th style="padding: 12px; border-bottom: 1px solid #ddd; color: #00372c; text-align: right;">Prix Unitaire</th>
              <th style="padding: 12px; border-bottom: 1px solid #ddd; color: #00372c; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${content.map(item => `
              <tr>
                <td style="padding: 12px; border-bottom: 1px solid #eee;">${item.name}</td>
                <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">${item.qty}</td>
                <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">${item.price} €</td>
                <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">${item.price * item.qty} €</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div style="margin-top: 30px; text-align: right;">
          <p style="font-size: 18px; color: #00372c;">Total à payer: <span style="font-weight: bold; color: #fcaa33;">${content.reduce((sum, i) => sum + (i.price * i.qty), 0)} €</span></p>
        </div>
      `;
    } else {
      // Free text for Contract/Assistant
      mainContentHtml = `
        <div style="margin-top: 20px; line-height: 1.6; color: #333; font-family: 'Helvetica'; white-space: pre-wrap;">
          ${content}
        </div>
      `;
    }

    const html = `
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        </head>
        <body style="padding: 40px; font-family: 'Helvetica';">
          ${headerHtml}
          ${mainContentHtml}
          <div style="margin-top: 80px; border-top: 1px solid #eee; padding-top: 20px; text-align: center; color: #999; font-size: 10px;">
            Document généré par l'Intelligence Mayela - Plateforme Entrepreneuriale Digitale
          </div>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    
    // Save to history
    const historyData = await AsyncStorage.getItem('MAYELA_DOC_HISTORY');
    const history = historyData ? JSON.parse(historyData) : [];
    const newDoc = {
      id: Date.now().toString(),
      title,
      type,
      date: new Date().toLocaleDateString('fr-FR'),
      uri
    };
    await AsyncStorage.setItem('MAYELA_DOC_HISTORY', JSON.stringify([newDoc, ...history].slice(0, 20)));

    await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    
    return uri;
  } catch (err) {
    console.error('Error generating PDF', err);
    throw err;
  }
};
