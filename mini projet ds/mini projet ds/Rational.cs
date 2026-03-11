using System;
namespace mini_projet_ds
{
    class Rational
    {
        public int num { get; set; }
        public int den { get; set; }
        public Rational(int num, int den)
        {
            this.num = num;
            if (den == 0) // pour verifier le denominateur
            {
                Console.WriteLine("le denominateur ne peut pas etre nul ch , le change ");
            }
            else
            {
                this.den = den;
            }
        }
        public void Afficher()
        {
            Console.WriteLine($"{num}/{den}");
        }
        public static Rational operator +(Rational R1, Rational R2) // addition : surcharge d'operateur
        {
            return new Rational(R1.num * R2.den + R2.num * R1.den, R1.den * R2.den).Simplification(); // cree un objet Rationel et return un resultat simplifier 
        }
        public static Rational operator -(Rational R1, Rational R2) // soustraction
        {
            return new Rational(R1.num * R2.den - R2.num * R1.den, R1.den * R2.den).Simplification();
        }
        public static Rational operator *(Rational R1, Rational R2) // multiplication
        {
            return new Rational(R1.num * R2.num, R1.den * R2.den).Simplification();
        }
        public static Rational operator /(Rational R1, Rational R2) // division
        {
            return new Rational(R1.num * R2.den, R1.den * R2.num).Simplification();
        }
        private int PGCD(int a, int b)
        {
            while (b != 0)
            {
                int aux = b;
                b = a % b;
                a = aux;
            }
            return Math.Abs(a);
        }
        public Rational Simplification()
        {
            int pgcd = PGCD(num, den);
            return new Rational(num /= pgcd, den /= pgcd);
        }
        public double Conversion()
        {
            return (double) num / den;
        }
        public static bool operator ==(Rational R1,Rational R2) // comparition
        {
            if (R1.Conversion() == R2.Conversion())
            {
                return true;
            }
            else
            {
                return false;
            }
        }
        public static bool operator !=(Rational R1, Rational R2)
        {
            if (R1.Conversion() == R2.Conversion())
            {
                return true;
            }
            else
            {
                return false;
            }
        }
        public static bool operator >=(Rational R1, Rational R2)
        {
            if (R1.Conversion() >= R2.Conversion())
            {
                return true;
            }
            else
            {
                return false;
            }
        }
        public static bool operator <=(Rational R1, Rational R2)
        {
            if (R1.Conversion() <= R2.Conversion())
            {
                return true;
            }
            else
            {
                return false;
            }
        }
        public static bool operator >(Rational R1, Rational R2)
        {
            if (R1.Conversion() > R2.Conversion())
            {
                return true;
            }
            else
            {
                return false;
            }
        }
        public static bool operator <(Rational R1, Rational R2)
        {
            if (R1.Conversion() < R2.Conversion())
            {
                return true;
            }
            else
            {
                return false;
            }
        }
    }
}