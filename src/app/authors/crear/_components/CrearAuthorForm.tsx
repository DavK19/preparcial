'use client'

import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { required } from 'zod/v4-mini';

const schema = z.object({
  name: z.string().min(2).max(100),
  country: z.string().min(3).max(30),
  birthyear: z.number().min(1800).max(new Date().getFullYear())
});

type FormFields = z.infer<typeof schema>;

const initialValues: FormFields = {
  name: '',
  country: '',
  birthyear: new Date().getFullYear()
};

export default function CrearAuthorForm() {

    const {register, handleSubmit, setError, formState: {errors, isSubmitting}} = useForm<FormFields>({
        defaultValues: initialValues,
        resolver: zodResolver(schema)
    });


    const onSubmit: SubmitHandler<FormFields> = async (data) =>{
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log('Form submitted:', data);
        } catch (error) {
            setError('name', {message: 'Error submitting form'});
            console.error('Submission error:', error);
        }
    }
    
        

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Crear Author Form</h1>
        <form className="w-2/3 p-5 flex flex-col gap-4 bg-gray-100 rounded shadow text-black" onSubmit={handleSubmit(onSubmit)}>  
            <h3 className="text-lg font-bold">Nombre</h3>
            <input 
                {...register('name', {required: "Campo requerido"})}
                placeholder="Nombre del Author"
                className="border p-2 rounded"
            />
            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
            
            <h3 className="text-lg font-bold">País</h3>
            <input 
                {...register('country', {required: "Campo requerido"})}
                placeholder="País del Author"
                className="border p-2 rounded"
            />
            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}

            <h3 className="text-lg font-bold">Año de Nacimiento</h3>
            <input 
                {...register('birthyear', { valueAsNumber: true, required: "Campo requerido" })}
                placeholder="Año de Nacimiento"
                className="border p-2 rounded"
            />
            {errors.birthyear && <span className="text-red-500 text-sm">{errors.birthyear.message}</span>}


            <button type="submit" className="bg-cyan-400 text-gray-500 p-2 rounded" disabled={isSubmitting}>
                {isSubmitting ? 'Creando...' : 'Crear Author'}
            </button>
        </form>
    </div>
  );
}