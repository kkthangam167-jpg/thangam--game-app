import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import styles from './SearchInput.module.css'

const searchSchema = z.object({
  search: z
    .string()
    .trim()
    .refine((value) => value.length === 0 || value.length >= 2, {
      message: 'Type at least 2 characters to search.',
    }),
})

type SearchFormData = z.infer<typeof searchSchema>

interface Props {
  value: string
  onSearchChange: (value: string) => void
}

const SearchInput = ({ value, onSearchChange }: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [inputValue, setInputValue] = useState(value)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: { search: value },
    mode: 'onChange',
  })

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setInputValue(value)
    setValue('search', value)
  }, [value, setValue])

  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    },
    [],
  )

  const registered = register('search')

  const onSubmit = (formData: SearchFormData) => {
    onSearchChange(formData.search.trim())
  }

  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      <span className={styles.icon} aria-hidden="true">
        🔍
      </span>
      <input
        {...registered}
        ref={(element) => {
          registered.ref(element)
          inputRef.current = element
        }}
        className={styles.input}
        value={inputValue}
        type="search"
        placeholder="Search games..."
        autoComplete="off"
        onChange={(event) => {
          const nextValue = event.target.value
          setInputValue(nextValue)
          setValue('search', nextValue, { shouldValidate: true })
          registered.onChange(event)

          if (debounceRef.current) clearTimeout(debounceRef.current)
          debounceRef.current = setTimeout(() => {
            const parsed = searchSchema.safeParse({ search: nextValue })
            if (parsed.success) onSearchChange(nextValue.trim())
          }, 350)
        }}
      />
      {errors.search && <p className={styles.error}>{errors.search.message}</p>}
    </form>
  )
}

export default SearchInput
