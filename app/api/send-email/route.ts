import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validação básica
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    // Enviar email para o seu endereço
    const result = await resend.emails.send({
      from: 'noreply@resend.dev', // Resend requer esse domínio para contas free
      to: 'gustavosm10000@gmail.com',
      subject: `Nova mensagem de ${name} - Portfolio`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00ff88; border-bottom: 2px solid #00ff88; padding-bottom: 10px;">
            Nova Mensagem do Portfolio
          </h2>
          
          <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #00ff88; margin: 20px 0;">
            <p><strong>Nome:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>
          
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #333;">Mensagem:</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
          
          <p style="font-size: 12px; color: #999;">
            Esta mensagem foi enviada através do formulário de contato do seu portfolio.
          </p>
        </div>
      `,
      replyTo: email,
    });

    if (result.error) {
      console.error('Erro ao enviar email:', result.error);
      return NextResponse.json(
        { error: 'Erro ao enviar email' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        success: true,
        message: 'Email enviado com sucesso!'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erro na API:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
