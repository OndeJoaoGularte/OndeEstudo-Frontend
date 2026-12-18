import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { ChevronDown } from 'lucide-react';
import type { Subject } from '../../../types/entities';
import { getSubjectArea, getSubjectAreaTextColor } from '../../../lib/brand';
import { useBrandTheme } from '../../../hooks/useBrandTheme';

// Interface para definir que este componente espera receber um objeto matéria
interface SubjectCardProps {
    subject: Subject;
}

// Função para formatar visualmente os nomes das séries, removendo a palavra "Ano" para economizar espaço
function formatGradeName(name: string) {
    return name.replace(/ Ano /i, ' ');
}

export function SubjectCard({ subject }: SubjectCardProps) {
    // Seta o estado inicial do accordion do card
    const [expanded, setExpanded] = React.useState(false);

    // Pega a lista de séries do objeto matéria e a ordena baseada no orderIndex
    const grades = [...(subject.grades || [])].sort((a, b) => a.orderIndex - b.orderIndex);

    // Soma o total de unidades de todas as séries da matéria para exibir no card
    const totalUnits = grades.reduce((acc, grade) => acc + (grade.units?.length || 0), 0);
    useBrandTheme();
    const area = getSubjectArea(subject.name);
    const areaText = getSubjectAreaTextColor(subject.name);

    return (
        <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full flex flex-col rounded-2xl overflow-hidden">
            {area && <div className="h-1.5 w-full" style={{ backgroundColor: area.color }} />}
            <div className="card-body p-5 sm:p-6 flex flex-col h-full">
                {/* Cabeçalho do Card */}
                <div className="flex flex-col gap-1 items-start mb-2">
                    {area && (
                        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: areaText ?? area.text }}>
                            {area.label}
                        </span>
                    )}
                    <Link
                        to="/materias/$subjectId"
                        params={{ subjectId: subject.id }}
                        className="card-title hover:text-primary transition-colors duration-300 hover:underline"
                        style={areaText ? { color: areaText } : undefined}
                    >
                        {subject.name}
                    </Link>

                    <span className="text-sm text-base-content/60 whitespace-nowrap">
                        {grades.length} {grades.length === 1 ? 'Série' : 'Séries'} | {totalUnits}{' '}
                        {totalUnits === 1 ? 'Unidade' : 'Unidades'}
                    </span>
                </div>

                <p className="text-base-content/80 text-sm md:text-base grow line-clamp-3">{subject.shortDescription}</p>

                {/* Botão Expandir */}
                <div className="card-actions justify-end mt-2">
                    <button
                        className="btn btn-ghost btn-sm text-base-content/60 hover:text-secondary hover:bg-base-200 transition-colors duration-300"
                        onClick={() => setExpanded(!expanded)}
                    >
                        Ver séries
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                </div>

                {/* Lista de Séries */}
                <div
                    className={`grid transition-all duration-300 ease-in-out ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                    <div className="overflow-hidden">
                        <div className="border-t border-base-200">
                            <h3 className="font-medium text-base-content/80 my-3">Séries Disponíveis:</h3>
                            {grades.length === 0 ? (
                                <p className="text-sm text-base-content/50 italic mb-2">
                                    Nenhuma série cadastrada no momento.
                                </p>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {grades.map((grade) => (
                                        <Link
                                            key={grade.id}
                                            to="/materias/$subjectId/$gradeId"
                                            params={{ subjectId: subject.id, gradeId: grade.id }}
                                            className="btn btn-outline btn-sm rounded-full font-normal border-base-300 text-base-content/70 hover:bg-secondary hover:text-secondary-content hover:border-secondary transition-colors duration-300"
                                        >
                                            {formatGradeName(grade.name)}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
