import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Textarea } from '@/Components/ui/textarea';
import { RadioGroup, RadioGroupItem } from "@/Components/ui/radio-group";
import { Checkbox } from "@/Components/ui/checkbox";
import { ClipboardList, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming you have a utils file similar to shadcn handling

interface SurveyQuestion {
    id: number;
    type: 'text' | 'textarea' | 'rating' | 'radio' | 'checkbox';
    question: string;
    options: any; // Can be string[] or {min: string, max: string}
    is_required: boolean;
}

interface Survey {
    id: number;
    title: string;
    description: string;
    type: 'normal' | 'high_priority';
    questions: SurveyQuestion[];
}

interface Props {
    auth: any;
    survey: Survey;
}

export default function SurveyShow({ auth, survey }: Props) {
    const form = useForm({
        answers: {} as Record<number, any>,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(route('survey.store', survey.id));
    };

    const handleCheckboxChange = (questionId: number, option: string, checked: boolean) => {
        const currentAnswers = form.data.answers[questionId] || [];
        let newAnswers;

        if (checked) {
            newAnswers = [...currentAnswers, option];
        } else {
            newAnswers = currentAnswers.filter((item: string) => item !== option);
        }

        form.setData('answers', {
            ...form.data.answers,
            [questionId]: newAnswers,
        });
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title={survey.title} />

            <div className="max-w-3xl mx-auto space-y-6">
                {survey.type === 'high_priority' && (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                        <div>
                            <h4 className="font-semibold">Survey Wajib</h4>
                            <p className="text-sm">Anda harus mengisi survey ini sebelum dapat mengakses dashboard kembali.</p>
                        </div>
                    </div>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            <ClipboardList className="h-6 w-6 text-primary" />
                            {survey.title}
                        </CardTitle>
                        <CardDescription className="text-base mt-2">
                            {survey.description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {survey.questions.map((question, index) => (
                                <div key={question.id} className="space-y-3 p-4 rounded-lg border bg-card/50">
                                    <Label className={cn("text-base font-medium", question.is_required && "after:content-['*'] after:ml-0.5 after:text-red-500")}>
                                        {index + 1}. {question.question}
                                    </Label>

                                    <div className="mt-2">
                                        {/* TEXT INPUT */}
                                        {question.type === 'text' && (
                                            <Input
                                                value={form.data.answers[question.id] || ''}
                                                onChange={(e) => form.setData('answers', { ...form.data.answers, [question.id]: e.target.value })}
                                                placeholder="Jawaban Anda..."
                                                required={question.is_required}
                                            />
                                        )}

                                        {/* TEXTAREA */}
                                        {question.type === 'textarea' && (
                                            <Textarea
                                                value={form.data.answers[question.id] || ''}
                                                onChange={(e) => form.setData('answers', { ...form.data.answers, [question.id]: e.target.value })}
                                                placeholder="Jawaban Anda..."
                                                rows={3}
                                                required={question.is_required}
                                            />
                                        )}

                                        {/* RADIO */}
                                        {question.type === 'radio' && question.options && Array.isArray(question.options) && (
                                            <RadioGroup
                                                value={form.data.answers[question.id] || ''}
                                                onValueChange={(value) => form.setData('answers', { ...form.data.answers, [question.id]: value })}
                                                required={question.is_required}
                                            >
                                                {question.options.map((option: string, idx: number) => (
                                                    <div key={idx} className="flex items-center space-x-2">
                                                        <RadioGroupItem value={option} id={`q${question.id}-opt${idx}`} />
                                                        <Label htmlFor={`q${question.id}-opt${idx}`} className="font-normal cursor-pointer">
                                                            {option}
                                                        </Label>
                                                    </div>
                                                ))}
                                            </RadioGroup>
                                        )}

                                        {/* CHECKBOX */}
                                        {question.type === 'checkbox' && question.options && Array.isArray(question.options) && (
                                            <div className="space-y-2">
                                                {question.options.map((option: string, idx: number) => (
                                                    <div key={idx} className="flex items-center space-x-2">
                                                        <Checkbox
                                                            id={`q${question.id}-opt${idx}`}
                                                            checked={(form.data.answers[question.id] || []).includes(option)}
                                                            onCheckedChange={(checked) => handleCheckboxChange(question.id, option, checked as boolean)}
                                                        />
                                                        <Label htmlFor={`q${question.id}-opt${idx}`} className="font-normal cursor-pointer">
                                                            {option}
                                                        </Label>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* RATING */}
                                        {question.type === 'rating' && (
                                            <div className="pt-2">
                                                <RadioGroup
                                                    value={form.data.answers[question.id] || ''}
                                                    onValueChange={(value) => form.setData('answers', { ...form.data.answers, [question.id]: value })}
                                                    className="flex gap-4 justify-center"
                                                    required={question.is_required}
                                                >
                                                    {[1, 2, 3, 4, 5].map((val) => (
                                                        <div key={val} className="flex flex-col items-center gap-1 cursor-pointer">
                                                            <RadioGroupItem value={val.toString()} id={`q${question.id}-r${val}`} className="peer sr-only" />
                                                            <Label
                                                                htmlFor={`q${question.id}-r${val}`}
                                                                className="w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer hover:bg-muted peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground peer-data-[state=checked]:border-primary transition-all font-semibold"
                                                            >
                                                                {val}
                                                            </Label>
                                                        </div>
                                                    ))}
                                                </RadioGroup>
                                                {/* Labels for Min/Max */}
                                                {question.options && !Array.isArray(question.options) && (question.options.min || question.options.max) && (
                                                    <div className="flex justify-between text-xs text-muted-foreground mt-2 px-2">
                                                        <span>{question.options.min}</span>
                                                        <span>{question.options.max}</span>
                                                    </div>
                                                )}
                                                {/* Labels for Array Based (Retroactive support or full labels) */}
                                                {question.options && Array.isArray(question.options) && (
                                                    <div className="flex justify-between text-xs text-muted-foreground mt-2 px-2">
                                                        <span>{question.options[0]}</span>
                                                        <span>{question.options[question.options.length - 1]}</span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {form.errors[`answers.${question.id}` as keyof typeof form.errors] && (
                                        <p className="text-sm text-destructive mt-1">
                                            {form.errors[`answers.${question.id}` as keyof typeof form.errors]}
                                        </p>
                                    )}
                                </div>
                            ))}

                            <div className="pt-4 flex justify-end">
                                <Button type="submit" size="lg" disabled={form.processing}>
                                    {form.processing ? 'Menyimpan...' : 'Kirim Jawaban'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
