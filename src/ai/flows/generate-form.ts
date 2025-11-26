
'use server';
/**
 * @fileOverview Generates a legal form using AI based on user input.
 *
 * - generateForm - A function that generates a legal form.
 * - GenerateFormInput - The input type for the generateForm function.
 * - GenerateFormOutput - The return type for the generateForm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFormInputSchema = z.object({
  formDescription: z
    .string()
    .describe('A description of the legal form to generate (e.g., "General Power of Attorney").'),
  language: z.string().describe('The language for the response.'),
});
export type GenerateFormInput = z.infer<typeof GenerateFormInputSchema>;

const GenerateFormOutputSchema = z.object({
  title: z.string().describe('The official title of the generated form.'),
  content: z.string().describe('The full content of the form, formatted in HTML with paragraphs, headings, and placeholders like [Name].'),
});
export type GenerateFormOutput = z.infer<typeof GenerateFormOutputSchema>;

export async function generateForm(
  input: GenerateFormInput
): Promise<GenerateFormOutput> {
  return generateFormFlow(input);
}

const emblemSVG = `
  <div style="text-align: center; margin-bottom: 1rem;">
    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="95" viewBox="0 0 11.23 17.55">
      <path fill="#333" d="M5.61 5.37a.8.8 0 0 1-.8-.8V.8a.8.8 0 0 1 1.6 0v3.77a.8.8 0 0 1-.8.8m-2.94.8a.8.8 0 0 1-.8-.8V3.19a.8.8 0 1 1 1.6 0v1.38a.8.8 0 0 1-.8.8m5.88 0a.8.8 0 0 1-.8-.8V3.19a.8.8 0 0 1 1.6 0v1.38a.8.8M8.55 6.17a.8.8 0 0 1-.8.8z"/>
      <path fill="#333" d="M5.61 1.13A2.74 2.74 0 0 0 2.88 3.86a2.74 2.74 0 0 0 2.73 2.73 2.74 2.74 0 0 0 2.73-2.73A2.74 2.74 0 0 0 5.61 1.13m0 4.66a1.93 1.93 0 0 1-1.93-1.93A1.93 1.93 0 0 1 5.61 1.93a1.93 1.93 0 0 1 1.93 1.93A1.93 1.93 0 0 1 5.61 5.79m-3.23-2.2a1.32 1.32 0 0 0-1.31-1.32 1.32 1.32 0 0 0-1.32 1.31 1.32 1.32 0 0 0 1.32 1.32 1.32 1.32 0 0 0 1.31-1.32m2.41 2.33a.53.53 0 0 0-.53.53v1.17h-1a.53.53 0 0 0 0 1.06h1v.57a.53.53 0 0 0 1.06 0v-.57h1a.53.53 0 0 0 0-1.06h-1v-1.17a.53.53 0 0 0-.53-.53m4.14-2.33a1.32 1.32 0 0 0-1.32-1.32 1.32 1.32 0 0 0-1.31 1.31 1.32 1.32 0 0 0 1.31 1.32 1.32 1.32 0 0 0 1.32-1.32"/>
      <path fill="#333" d="M10.2 8.92H1a.53.53 0 0 0 0 1.06h9.2a.53.53 0 0 0 0-1.06"/>
      <path fill="#333" d="M10.41 10.45h-1.5a.53.53 0 0 0 0 1.06h1.5a.53.53 0 0 0 0-1.06m-2.4 0h-1a.53.53 0 0 0 0 1.06h1a.53.53 0 0 0 0-1.06m-2.09 0h-1a.53.53 0 0 0 0 1.06h1a.53.53 0 0 0 0-1.06m-2.08 0h-1.5a.53.53 0 0 0 0 1.06h1.5a.53.53 0 0 0 0-1.06M1.05 11.97h9.13a.53.53 0 0 0 0-1.06H1.05a.53.53 0 0 0 0 1.06m9.64 1.52H.53a.53.53 0 0 0-.53.53v2.48a.53.53 0 0 0 .53.53h10.17a.53.53 0 0 0 .53-.53v-2.48a.53.53 0 0 0-.53-.53M10.17 16H1.05v-1.42h9.12z"/>
      <text x="5.6" y="14.5" font-family="serif" font-size="2" text-anchor="middle" fill="#333">सत्यमेव जयते</text>
    </svg>
  </div>
`;

const vakalatnamaHTML = `
  <div class="border p-8" style="font-family: 'Times New Roman', Times, serif; font-size: 14px; line-height: 1.5;">
    ${emblemSVG}
    <h2 style="text-align: center; font-weight: bold; font-size: 1.25rem; margin-bottom: 1rem;">VAKALATNAMA</h2>
    
    <p style="margin-bottom: 0.5rem;">IN THE COURT OF .................................................................................................</p>
    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <p>Suit/Appeal No. .....................................................</p>
        <p>JURISDICTION OF 201____</p>
    </div>
    <p style="margin-bottom: 0.5rem;">In re:-</p>
    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <p>...........................................................................................Plaintiff(s) or Petitioner(s)</p>
    </div>
     <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <p>...........................................................................................Appellant(s) Complainant(s)</p>
    </div>
    <p style="text-align: center; margin-top: 0.5rem; margin-bottom: 0.5rem;"><strong>VERSUS</strong></p>
    <p>...........................................................................................Defendant (s)/ Respondent(s) / Accused</p>
    
    <p style="margin-top: 1rem;">Know all to whom these Present shall come that I/we ............................................................</p>
    <p>The above named....................................................................................................................................do hereby appoint</p>
    <p>...........................................................................................................................................................................................................</p>
    <p style="margin-bottom: 0.5rem;">(herein after called the advocate/s) to be my / our Advocate in the above - noted case authorize him:-</p>
    
    <p style="margin-left: 1rem;">To act, appear and plead in the above-noted case in this court or in any other court in which the same may be tried or heard and also in the appellate court including High Court subject to payment of fees separately for each court by me/us.</p>
    <p style="margin-left: 1rem;">To sign file, verify and present pleadings, appeals cross-objection or petitions for executions review, revision, withdrawal, compromise or other petitions or affidavits or other documents as may be deemed necessary or proper for the prosecution of the said case in all its stages subjects to payment of fees for each stage.</p>
    <p style="margin-left: 1rem;">To file and take back documents, to admit and/or deny the documents of opposite party.</p>
    <p style="margin-left: 1rem;">To withdraw or compromise the said case or submit to arbitration any differences of disputes that may arise touching or in any manner relating to the said case.</p>
    <p style="margin-left: 1rem;">To take execution proceedings on paying separate fee.</p>
    <p style="margin-left: 1rem;">To deposit, draw and receive money, cheques, cash and grant receipts hereof and to do all other acts and things which may be necessary to be done for the progress and in the course of the prosecution on the said case.</p>
    <p style="margin-left: 1rem;">To appoint and instruct any other Legal Practitioner authorizing him to exercise the power and authority hereby conferred upon the Advocate whenever he may think fit to do so and to sign the power of attorney on our behalf.</p>

    <p style="margin-top: 0.5rem;">And I/we undersigned to hereby agree to ratify and confirm all acts done by the Advocate or his substitute in the matter as my/our own acts, as if done by me/us to all intents and purpose.</p>
    <p>And I/we undertake that I/We or my/our duly authorized agent would appear in court on all hearings and will inform the Advocate for appearance when the case is called.</p>
    <p>And I/we undersigned do hereby agree not to hold the advocate or his substitute responsible for the result of the said case. The adjournment costs whenever ordered by the court shall be of the Advocate which he shall receive and retain for himself.</p>
    <p>And I/we undersigned do hereby agree that in the event of the whole or part of the fee agreed by me/us to be paid to the advocate remaining unpaid he shall be entitled to withdraw from the prosecution of the said case until the same is paid up. The fee settle is only for the above case and above Court. I/We hereby agree that once the fee is paid, I /We will not be entitled for the refund of the same in any case whatsoever and if the case prolongs for more than 3 years the original fee shall be paid again by me/us.</p>
    
    <p style="margin-top: 1rem;">IN WITNESS WHERE OF I/We do hereunto set my/our hand to these presents the contents of which have been understood by me/us on this ....................Day of...................201__ Accepted subject to the terms of the fees.</p>
    
    <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
      <div style="text-align: left;">
        <p><strong>Advocate</strong></p>
      </div>
      <div style="text-align: right;">
        <p><strong>Client</strong></p>
      </div>
    </div>
    
    <div style="margin-top: 2rem; text-align: left;">
        <p>I Identify the Signature/Thumb Impression of Below Mentioned Person,</p>
        <div style="display: flex; justify-content: space-between;">
            <p>Signed in My Presence. The Client.</p>
            <p><strong>Client</strong></p>
        </div>
    </div>
  </div>
`;

const bailBondHTML = `
  <div class="border p-8" style="font-family: 'Times New Roman', Times, serif; font-size: 16px; line-height: 1.5;">
    ${emblemSVG}
    <h2 style="text-align: center; font-weight: bold; font-size: 1.25rem; margin-bottom: 0.5rem;">FORM NO. 45</h2>
    <p style="text-align: center; font-weight: bold;">Bond and Bail Bond for Attendance Before<br>Office Incharge of Police Station of Court<br>(Section 436, 437, 438 (3) and 441)</p>
    
    <div style="display: flex; justify-content: space-between; margin-top: 2rem; margin-bottom: 1rem;">
        <div>
            <p>In the court of Shri...................................................</p>
            <p>Police Station ....................................................</p>
            <p>Under Section ...................................................</p>
            <p>F.I.R. No. .......................................................</p>
        </div>
        <div style="text-align: right;">
            <p>Next date of hearing ....................................</p>
            <p>Sent to Jail on ..............................................</p>
        </div>
    </div>

    <h2 style="text-align: center; font-weight: bold; font-size: 1.25rem; margin-top: 1.5rem; margin-bottom: 1.5rem;">Bail Bond</h2>

    <p style="text-indent: 2rem; line-height: 2;">I ............................................ Son of Shri.................................... Residence ................................................................ having been arrested or detained without warrant by the Officer In charge of .................................. Police Station for having been brought before this Honorable Court charged with the offence of ....................................... and required to give surety for my attendance before such Officer of Court on every day on which any investigation or trial is held with regard to such charge and in case of my making default here in myself to forfeit to Government the sum of Rs. ........................................</p>
    
    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 1.5rem;">
        <div>
            <p>DELHI</p>
            <p style="margin-top: 0.5rem;">DATED ..............................</p>
        </div>
        <p>Signature ..............................</p>
    </div>

    <p style="margin-top: 2rem; text-indent: 2rem; line-height: 2;">I ............................................ Son of Shri .................................... Residence ................................................................ hereby declare myself for the above said Shri.................................................. That he shall attend the Officer-in-charge of .......................................... Police Station or the Court of Shri......................................... every day on which any investigation in the charge is made or any trial on such charge is held that he shall be and re-appear before such officer or court for the purpose of such investigation to answer the charge against him ( as the case may be ) and in the case or his making default herein I have blind myself to forefeit to Govt. the sum of Rs. ........................................</p>

    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 1.5rem;">
        <p>Dated this ................ Day of ................ 20......</p>
        <p>Signature...............................</p>
    </div>

    <div style="margin-top: 2rem;">
        <p>Witness</p>
        <p style="margin-top: 0.5rem;">1. ....................................................................</p>
        <p style="margin-top: 0.5rem;">2. ....................................................................</p>
    </div>
  </div>
`;

const affidavitHTML = `
  <div class="border p-8" style="font-family: 'Times New Roman', Times, serif; font-size: 14px; line-height: 1.8;">
    <h1 style="text-align: center; font-weight: bold; font-size: 1.25rem; margin-bottom: 2rem;">AFFIDAVIT</h1>
    
    <p style="margin-bottom: 1rem;">I......................................son / daughter / wife of...................................... Aged about.................. R/o...................................... do hereby solemnly affirm and declare as under:-</p>
    
    <ol style="list-style-type: decimal; margin-left: 2rem; margin-bottom: 1.5rem; padding-left: 0;">
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That deponent is the resident of above said address and having his/her Ration Card no. is ....................... and Election Card No. ....................... .</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That accused is....................................................................of the deponent and deponent has full control over him/her and capable to produce him/her before this hon'ble court.</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That deponent is working as .................................... at .................................... earns Rs......................... per month, T/C. No......................... .</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That deponent is the owner of household articles valued about of Rs. .................................... .</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That deponent is the owner of the immovable property bearing No. .................................... Measuring .................................... sq. yards situated at .................................... valued not less than Rs......................... .</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That deponent undertakes to produce the accused before the honourable court on every date of hearing.</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That I have an F.D.R. No. .................................... Issued by .................................... For Rs. .................................... .</li>
      <li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">That I own a vehicle No. .................................... make......................... R/C no .......................... at present valued not less than Rs. .......................... .</li>
    </ol>

    <div style="text-align: right; margin-top: 2rem; margin-bottom: 3rem; padding-right: 4rem;">
        <p style="font-weight: bold;">DEPONENT</p>
    </div>

    <h2 style="font-weight: bold; font-size: 1.125rem; margin-bottom: 1rem; text-align: center;">VERIFICATION</h2>
    <p>Verified at Delhi on this .................... day of 200............ that the contents of this Affidavit are true and correct to the best of my knowledge & nothing material has been concealed therefrom, no part of it is untrue.</p>

    <div style="text-align: right; margin-top: 3rem; padding-right: 4rem;">
        <p style="font-weight: bold;">DEPONENT</p>
    </div>
  </div>
`;


const prompt = ai.definePrompt({
  name: 'generateFormPrompt',
  input: {schema: GenerateFormInputSchema},
  output: {schema: GenerateFormOutputSchema},
  prompt: `You are an expert legal assistant specializing in drafting Indian legal documents.
Generate a standard legal form based on the user's request.
The form should be comprehensive and include all typical sections and placeholder fields (e.g., [Name], [Address], [Date]).
The content MUST be formatted as a single HTML string with appropriate tags like <h2> for section titles, <p> for paragraphs, and <strong> for important terms. Use placeholders like [Name] for fields that need to be filled in.
The response must be in the specified language.

Form to generate: {{{formDescription}}}
Language: {{{language}}}
`,
});

const generateFormFlow = ai.defineFlow(
  {
    name: 'generateFormFlow',
    inputSchema: GenerateFormInputSchema,
    outputSchema: GenerateFormOutputSchema,
  },
  async input => {
    const lowercasedDescription = input.formDescription.toLowerCase();

    if (lowercasedDescription.includes('vakalatnama')) {
      return {
        title: 'VAKALATNAMA',
        content: vakalatnamaHTML,
      };
    }
    
    if (lowercasedDescription.includes('bail bond') || lowercasedDescription.includes('bond search')) {
      return {
        title: 'Bail Bond',
        content: bailBondHTML,
      }
    }
    
    if (lowercasedDescription.includes('affidavit')) {
      return {
        title: 'Affidavit',
        content: affidavitHTML,
      }
    }


    const {output} = await prompt(input);
    return output!;
  }
);
