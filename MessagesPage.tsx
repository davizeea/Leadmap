import { useState } from 'react';
import { MessageSquare, Plus, Edit3, Trash2, Copy, X, Check, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MessageTemplate } from '../types';

const variables = ['{nome}', '{nicho}', '{cidade}'];

export function MessagesPage() {
  const { templates, addTemplate, updateTemplate, deleteTemplate, toast } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newContent, setNewContent] = useState('');
  

  const handleEdit = (t: MessageTemplate) => {
    setEditingId(t.id);
    setEditContent(t.content);
  };

  const handleSaveEdit = () => {
    if (editingId) {
      updateTemplate(editingId, editContent);
      setEditingId(null);
    }
  };

  const handleAddNew = () => {
    if (!newName || !newContent) { toast('Preencha nome e conteúdo', 'error'); return; }
    addTemplate({ name: newName, content: newContent });
    setNewName('');
    setNewContent('');
    setShowNewForm(false);
  };

  const copyTemplate = (content: string) => {
    const rendered = content
      .replace(/{nome}/g, 'Nome da Empresa')
      .replace(/{nicho}/g, 'barbearia')
      .replace(/{cidade}/g, 'Maringá');
    navigator.clipboard.writeText(rendered);
    toast('Template copiado!');
  };

  const insertVariable = (setter: React.Dispatch<React.SetStateAction<string>>, variable: string) => {
    setter(prev => prev + variable);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Templates de Mensagens</h1>
          <p className="text-slate-400 text-sm mt-1">Crie e gerencie seus templates com variáveis dinâmicas</p>
        </div>
        <button
          onClick={() => setShowNewForm(true)}
          className="btn-primary px-4 py-2.5 rounded-xl text-white font-medium text-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Novo Template
        </button>
      </div>

      {/* Variables guide */}
      <div className="glass-card border border-violet-500/15 rounded-2xl p-4">
        <p className="text-violet-300 text-xs font-medium mb-2 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5" />
          Variáveis disponíveis
        </p>
        <div className="flex gap-2 flex-wrap">
          {variables.map(v => (
            <code key={v} className="text-xs bg-violet-500/10 text-violet-300 border border-violet-500/20 px-2.5 py-1 rounded-lg font-mono">
              {v}
            </code>
          ))}
        </div>
        <p className="text-slate-600 text-xs mt-2">As variáveis são substituídas automaticamente pelos dados reais de cada lead.</p>
      </div>

      {/* New template form */}
      {showNewForm && (
        <div className="glass border border-violet-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-semibold">Novo Template</h3>
            <button onClick={() => setShowNewForm(false)} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Nome do template</label>
            <input
              type="text"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="Ex: Proposta de Site"
              className="input-dark w-full px-4 py-2.5 rounded-xl text-sm"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs text-slate-400">Conteúdo da mensagem</label>
              <div className="flex gap-1">
                {variables.map(v => (
                  <button
                    key={v}
                    onClick={() => insertVariable(setNewContent, v)}
                    className="text-xs bg-violet-500/10 text-violet-400 border border-violet-500/20 px-2 py-0.5 rounded hover:bg-violet-500/15 transition-colors"
                  >
                    +{v}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              rows={5}
              placeholder="Digite sua mensagem aqui..."
              className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowNewForm(false)}
              className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white text-sm transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleAddNew}
              className="flex-1 btn-primary py-2.5 rounded-xl text-white font-medium text-sm flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              Salvar Template
            </button>
          </div>
        </div>
      )}

      {/* Templates list */}
      <div className="grid gap-4">
        {templates.map(t => (
          <div key={t.id} className="glass-card border border-white/5 rounded-2xl p-5 card-hover">
            {editingId === t.id ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{t.name}</span>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(null)} className="text-slate-500 hover:text-white text-xs flex items-center gap-1 transition-colors">
                      <X className="w-3.5 h-3.5" /> Cancelar
                    </button>
                    <button onClick={handleSaveEdit} className="text-violet-400 hover:text-violet-300 text-xs flex items-center gap-1 transition-colors">
                      <Check className="w-3.5 h-3.5" /> Salvar
                    </button>
                  </div>
                </div>
                <div className="flex gap-1 flex-wrap mb-1">
                  {variables.map(v => (
                    <button
                      key={v}
                      onClick={() => insertVariable(setEditContent, v)}
                      className="text-xs bg-violet-500/10 text-violet-400 border border-violet-500/20 px-2 py-0.5 rounded hover:bg-violet-500/15 transition-colors"
                    >
                      +{v}
                    </button>
                  ))}
                </div>
                <textarea
                  value={editContent}
                  onChange={e => setEditContent(e.target.value)}
                  rows={6}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none"
                />
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{t.name}</h3>
                    <p className="text-slate-600 text-xs mt-0.5">Usado {t.usageCount}x</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyTemplate(t.content)}
                      className="w-7 h-7 rounded-lg bg-white/4 text-slate-500 hover:text-violet-400 flex items-center justify-center transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleEdit(t)}
                      className="w-7 h-7 rounded-lg bg-white/4 text-slate-500 hover:text-blue-400 flex items-center justify-center transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteTemplate(t.id)}
                      className="w-7 h-7 rounded-lg bg-white/4 text-slate-500 hover:text-red-400 flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="bg-white/3 rounded-xl p-4 border border-white/5 relative group">
                  <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{t.content}</p>
                  {/* Hover preview */}
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <p className="text-xs text-slate-600 mb-2">Preview com dados de exemplo:</p>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {t.content
                        .replace(/{nome}/g, 'Barbearia do Zé')
                        .replace(/{nicho}/g, 'barbearia')
                        .replace(/{cidade}/g, 'Maringá')
                        .substring(0, 150)}...
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* WhatsApp tips */}
      <div className="glass-card border border-emerald-500/15 rounded-2xl p-5">
        <h3 className="text-white font-medium mb-3 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          Dicas de prospecção pelo WhatsApp
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            'Envie mensagens entre 9h e 18h para maior taxa de resposta',
            'Personalize sempre o {nome} – mensagens genéricas têm 60% menos retorno',
            'Aguarde 24h antes de enviar follow-up',
            'Use o Modo Caça para prospectar em série com mais eficiência',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
              <span className="text-slate-400">{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
