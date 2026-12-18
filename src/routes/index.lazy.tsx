import { createLazyFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { SubjectCard } from '../components/ui/cards/SubjectCard';
import { BrandLogo } from '../components/brand/BrandLogo';
import type { Subject } from '../types/entities';

export const Route = createLazyFileRoute('/')({
    component: function HomePage() {
        // Busca todas as matérias cadastradas no backend
        const {
            data: subjects,
            isLoading,
            isError,
        } = useQuery<Subject[]>({
            queryKey: ['subjects'],
            queryFn: async () => {
                const response = await api.get('/subjects');
                return response.data;
            },
        });

        // Mostra um spinner de carregamento enquanto aguarda a resposta da API 
        if (isLoading) {
            return (
                <div className="flex justify-center items-center min-h-[60vh]">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            );
        }

        // Feedback visual caso o backend esteja fora do ar ou retorne erro
        if (isError) {
            return (
                <div className="text-center p-10 flex flex-col items-center gap-4">
                    <BrandLogo kind="mark" className="w-16 h-16" alt="" />
                    <p className="text-error font-semibold text-lg">Ocorreu um erro ao buscar as matérias.</p>
                </div>
            );
        }
        
        // Ordena as matérias em ordem alfabética
        const sortedSubjects = subjects
            ? [...subjects].sort((a, b) => a.name.localeCompare(b.name))
            : [];

        return (
            <main className="container mx-auto px-4 py-8 max-w-7xl animate-in fade-in duration-700">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h1 className="text-xl md:text-2xl font-medium text-base-content/70 font-display">
                        Você já se perguntou...
                    </h1>
                    <BrandLogo className="w-3/5 sm:w-2/5 md:w-1/3 max-w-xs object-contain m-3" alt="Onde Estudo Logo" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedSubjects.map((subject) => (
                        <SubjectCard key={subject.id} subject={subject} />
                    ))}
                </div>
            </main>
        );
    }
});